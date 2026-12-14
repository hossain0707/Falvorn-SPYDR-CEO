"use strict";
// OS03-05. Customer OAuth connections are separate from mission/tool grants.
// No provider tokens, auth codes, verifier or secret values in client responses.
const crypto=require("node:crypto"),org=require("./_organizations");
const fail=(status,message)=>Object.assign(Error(message),{status});
const table="spydr_v3_connections",provider="google.calendar";
const scope="https://www.googleapis.com/auth/calendar.calendarlist.readonly";
const fields="id,provider,status,created_at,updated_at,access_expires_at";
const actions=new Set(["connection-list","connection-start","connection-disconnect"]);
const uuid=v=>{if(typeof v!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v))throw fail(400,"Invalid connection ID.");return v.toLowerCase()};
const hash=v=>crypto.createHash("sha256").update(v).digest("hex");
const challenge=v=>crypto.createHash("sha256").update(v).digest("base64url");
function settings(env=process.env){
 const {SPYDR_GOOGLE_OAUTH_CLIENT_ID:clientId,SPYDR_GOOGLE_OAUTH_CLIENT_SECRET:clientSecret,SPYDR_GOOGLE_OAUTH_REDIRECT_URI:redirectUri,SPYDR_TOOL_CREDENTIAL_KEY:keyText}=env;
 if(env.SPYDR_ENABLE_CUSTOMER_CONNECTIONS!=="true"||!clientId||!clientSecret||!redirectUri||!keyText)throw fail(503,"Customer account connections are not configured.");
 const key=Buffer.from(keyText,"base64");let u;
 try{u=new URL(redirectUri)}catch{throw fail(503,"Invalid connection configuration.")}
 if(key.length!==32||u.protocol!=="https:"||u.username||u.password||u.port||u.hash||u.pathname!=="/api/workspace"||u.search!=="?action=oauth-callback")throw fail(503,"Invalid connection configuration.");
 return{clientId,clientSecret,redirectUri,key};
}
function configured(){try{settings();return true}catch{return false}}
const aad=r=>Buffer.from([uuid(r.owner_id),uuid(r.organization_id),uuid(r.id),provider].join(":"));
function seal(value,r,key){const iv=crypto.randomBytes(12),c=crypto.createCipheriv("aes-256-gcm",key,iv);c.setAAD(aad(r));const ciphertext=Buffer.concat([c.update(JSON.stringify(value),"utf8"),c.final()]);return["v1",iv.toString("base64url"),c.getAuthTag().toString("base64url"),ciphertext.toString("base64url")].join(".")}
function open(value,r,key){const [v,i,t,x,...extra]=String(value).split(".");if(v!=="v1"||extra.length||!i||!t||!x)throw Error("Invalid encrypted envelope");const d=crypto.createDecipheriv("aes-256-gcm",key,Buffer.from(i,"base64url"));d.setAAD(aad(r));d.setAuthTag(Buffer.from(t,"base64url"));return JSON.parse(Buffer.concat([d.update(Buffer.from(x,"base64url")),d.final()]).toString("utf8"))}
function one(rows){if(!Array.isArray(rows)||rows.length!==1)throw fail(409,"Connection state changed. Refresh.");return rows[0]}
function safe(r){return{id:r.id,provider:r.provider,status:r.status,created_at:r.created_at,updated_at:r.updated_at,access_expires_at:r.access_expires_at}}
function pathFor(owner,workspace,id){return table+"?owner_id=eq."+uuid(owner)+"&organization_id=eq."+uuid(workspace)+(id?"&id=eq."+uuid(id):"")}
async function limitedJson(res){if(!res.ok||!res.body)throw Error("Provider request failed");const reader=res.body.getReader();let size=0,parts=[];try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>65536){await reader.cancel();throw Error("Provider response too large")}parts.push(Buffer.from(value))}}finally{reader.releaseLock()}return JSON.parse(Buffer.concat(parts).toString("utf8"))}
async function exchange(code,verifier,cfg,fetcher){const form=new URLSearchParams({client_id:cfg.clientId,client_secret:cfg.clientSecret,redirect_uri:cfg.redirectUri,grant_type:"authorization_code",code,code_verifier:verifier});const x=await limitedJson(await fetcher("https://oauth2.googleapis.com/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:form.toString(),redirect:"error",signal:AbortSignal.timeout(10000)}));
 if(typeof x.access_token!=="string"||x.access_token.length<10||x.access_token.length>4096||String(x.token_type).toLowerCase()!=="bearer"||!Number.isInteger(x.expires_in)||x.expires_in<60||x.expires_in>86400||String(x.scope||"").trim()!==scope)throw Error("Unexpected token or permission scope");
 // Initial provider consent is intentionally online-only. No long-lived refresh
 // token is retained; renewal requires a fresh consent flow until refresh/revoke
 // race and key-rotation review are completed.
 return{accessToken:x.access_token,expiresAt:new Date(Date.now()+x.expires_in*1000).toISOString()};
}
async function handle(db,owner,b,{env=process.env}={}){
 const cfg=settings(env),own=uuid(owner),workspace=uuid(b.organizationId);await org.membership(db,own,workspace);
 const filter=pathFor(own,workspace);
 if(b.action==="connection-list"){const rows=await db(filter+"&select="+fields+"&order=created_at.desc&limit=30");return{connections:rows.map(safe),providers:[{id:provider,label:"Google Calendar",permissions:[scope],renewal:"Fresh consent after token expiry; no refresh token stored"}]}}
 if(b.confirmed!==true)throw fail(400,"Explicit account connection confirmation required.");
 if(b.action==="connection-disconnect"){
 const r=one(await db(pathFor(own,workspace,b.connectionId)+"&status=in.(pending,exchanging,active)&select="+fields,"PATCH",{status:"revoked",secret_envelope:null,updated_at:new Date().toISOString()}));return{connection:safe(r),providerRevocationRequired:true};
 }
 if(b.action!=="connection-start"||b.provider!==provider)throw fail(400,"Unknown account provider.");
 const id=crypto.randomUUID(),state=crypto.randomBytes(32).toString("base64url"),verifier=crypto.randomBytes(48).toString("base64url"),r={id,owner_id:own,organization_id:workspace,provider,state_hash:hash(state)};
 r.secret_envelope=seal({verifier},r,cfg.key);
 const saved=one(await db(table+"?select="+fields,"POST",r));
 const url=new URL("https://accounts.google.com/o/oauth2/v2/auth");url.search=new URLSearchParams({client_id:cfg.clientId,redirect_uri:cfg.redirectUri,response_type:"code",scope,access_type:"online",prompt:"select_account consent",state,code_challenge:challenge(verifier),code_challenge_method:"S256"}).toString();
 return{connection:safe(saved),authorizationUrl:url.href};
}
// Public redirect: opaque, single-use state + PKCE authorize only the exact
// workspace connection that the authenticated owner initiated. No session token
// is needed in the callback URL. No provider error details are returned.
async function callback(db,q,{env=process.env,fetcher=fetch}={}){
 const cfg=settings(env);
 if(typeof q?.state!=="string"||!/^[A-Za-z0-9_-]{43}$/.test(q.state))throw fail(400,"Invalid authorization state.");
 const filter=table+"?state_hash=eq."+hash(q.state);
 const claimed=one(await db(filter+"&status=eq.pending&state_expires_at=gt."+encodeURIComponent(new Date().toISOString())+"&select=id,owner_id,organization_id,provider,secret_envelope","PATCH",{status:"exchanging",updated_at:new Date().toISOString()}));
 const target=pathFor(claimed.owner_id,claimed.organization_id,claimed.id)+"&status=eq.exchanging&select="+fields;
 try{
  if(q.error||typeof q.code!=="string"||q.code.length<4||q.code.length>4096)throw Error("Consent not granted");
  const verifier=open(claimed.secret_envelope,claimed,cfg.key).verifier;
  if(typeof verifier!=="string"||!/^[A-Za-z0-9_-]{64}$/.test(verifier))throw Error("Invalid verifier");
  const token=await exchange(q.code,verifier,cfg,fetcher);
  const result=one(await db(target,"PATCH",{status:"active",secret_envelope:seal({accessToken:token.accessToken},claimed,cfg.key),access_expires_at:token.expiresAt,updated_at:new Date().toISOString()}));
  return safe(result);
 }catch{
  try{await db(target,"PATCH",{status:"failed",secret_envelope:null,updated_at:new Date().toISOString()})}catch{}
  throw fail(409,"Connection was not completed. Return to SPYDR and start a new connection.");
 }
}
async function active(db,owner,workspace){if(!configured())return [];const rows=await db(pathFor(owner,workspace)+"&provider=eq."+provider+"&status=eq.active&access_expires_at=gt."+encodeURIComponent(new Date(Date.now()+15000).toISOString())+"&select="+fields+"&limit=10");return rows.map(safe)}
async function calendarSummary(db,owner,workspace,id,fetcher=fetch){
 const token=await getAccess(db,owner,workspace,id);
 const u=new URL("https://www.googleapis.com/calendar/v3/users/me/calendarList");
 u.search=new URLSearchParams({maxResults:"250",fields:"nextPageToken,items(accessRole,primary)"}).toString();
 const x=await limitedJson(await fetcher(u.href,{method:"GET",headers:{Authorization:"Bearer "+token,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(8000)}));
 if(!Array.isArray(x.items)||x.items.length>250)throw Error("Unexpected calendar list");
 const roles={owner:0,writer:0,reader:0,freeBusyReader:0,other:0};
 for(const item of x.items){const role=Object.hasOwn(roles,item?.accessRole)?item.accessRole:"other";roles[role]++}
 return{calendarCountOnPage:x.items.length,accessRoles:roles,primaryPresent:x.items.some(i=>i?.primary===true),partial:!!x.nextPageToken,observedAt:new Date().toISOString()}
}
async function getAccess(db,owner,workspace,id,{env=process.env}={}){
 const cfg=settings(env),r=one(await db(pathFor(owner,workspace,id)+"&provider=eq."+provider+"&status=eq.active&access_expires_at=gt."+encodeURIComponent(new Date(Date.now()+15000).toISOString())+"&select=id,owner_id,organization_id,provider,secret_envelope,access_expires_at&limit=1"));
 const token=open(r.secret_envelope,r,cfg.key).accessToken;if(typeof token!=="string")throw fail(409,"Connection expired or unavailable.");return token;
}
module.exports={actions,configured,handle,callback,getAccess,active,calendarSummary,seal,open,provider,scope};
