"use strict";
// OS03-01: deliberately narrow, one-shot, human-approved read-only tool.
// No credentials, arbitrary URLs, model-generated commands or external writes.
const org=require("./_organizations");
const fail=(status,message)=>Object.assign(new Error(message),{status});
const uuid=v=>{if(typeof v!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v))throw fail(400,"Invalid ID.");return v.toLowerCase()};
const tool="github.public_repository_metadata";
const registry=Object.freeze([{id:tool,label:"GitHub public repository metadata",risk:"external-read",authorization:"One confirmed request per grant; exact public repository; expires in ten minutes",externalWrites:false}]);
const actions=new Set(["tool-list","tool-suggestions","tool-grants","tool-grant","tool-execute","tool-revoke"]);
const fields="id,mission_id,tool_id,resource,status,created_at,expires_at,claimed_at,finished_at,receipt";
const table="spydr_v3_tool_grants";
function resource(v){if(typeof v!=="string"||!/^[A-Za-z0-9][A-Za-z0-9-]{0,38}\/[A-Za-z0-9_.-]{1,100}$/.test(v)||v.split("/")[1]==="."||v.split("/")[1]==="..")throw fail(400,"Use an exact GitHub owner/repository name.");return v.toLowerCase()}
function exact(rows){if(!Array.isArray(rows)||rows.length!==1)throw fail(409,"Grant unavailable, expired, already used or revoked.");return rows[0]}
function approved(row){return row.state?.decision==="approved"&&["approved","nexus_running","nexus2_running","completed"].includes(row.state.status)}
// Conservative automatic discovery: inspect only explicit public repository URLs
// in the approved objective and task instructions. No inference or network call.
function suggest(row){
 if(!approved(row))return [];
 const sources=[{label:"Mission objective",text:row.state.objective},...(Array.isArray(row.state.tasks)?row.state.tasks.slice(0,20).map(t=>({label:"Task "+String(t.id).slice(0,40),text:t.instruction})):[])],found=new Map();
 for(const s of sources){if(typeof s.text!=="string")continue;
 for(const match of s.text.slice(0,8000).matchAll(/https:\/\/github\.com\/([A-Za-z0-9][A-Za-z0-9-]{0,38}\/[A-Za-z0-9_.-]{1,100})(?=$|[\s)\]>,;])/gi)){
  try{const repo=resource(match[1].replace(/\.$/,""));if(!found.has(repo)&&found.size<5)found.set(repo,{toolId:tool,resource:repo,source:s.label,reason:"Explicit GitHub repository URL in approved mission context; metadata lookup may help."})}catch{}
 }}
 return [...found.values()];
}
async function readMetadata(repo,fetcher){
 const u="https://api.github.com/repos/"+repo;
 const res=await fetcher(u,{method:"GET",redirect:"error",signal:AbortSignal.timeout(8000),headers:{Accept:"application/vnd.github+json","User-Agent":"Falvorn-SPYDR-OS03","X-GitHub-Api-Version":"2022-11-28"}});
 if(!res.ok)throw Error("provider_http_error");
 if(!res.body)throw Error("provider_invalid_response");
 const reader=res.body.getReader();let size=0,parts=[];
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>65536){await reader.cancel();throw Error("provider_response_too_large")}parts.push(Buffer.from(value))}}finally{reader.releaseLock()}
 const x=JSON.parse(Buffer.concat(parts).toString("utf8"));
 if(x.private!==false||typeof x.full_name!=="string"||x.full_name.toLowerCase()!==repo)throw Error("provider_resource_mismatch");
 const count=v=>Number.isSafeInteger(v)&&v>=0?v:null;
 return{repository:repo,url:"https://github.com/"+repo,stars:count(x.stargazers_count),forks:count(x.forks_count),openIssues:count(x.open_issues_count),archived:x.archived===true,observedAt:new Date().toISOString()};
}
async function handle(db,owner,b,{fetcher=fetch,getMission}={}){
 const own=uuid(owner),scope=uuid(b.organizationId);await org.membership(db,own,scope);
 if(b.action==="tool-list")return{tools:registry};
 const mission=uuid(b.id),row=await getMission(mission,own);
 await org.assertMissionScope(db,own,row,scope);
 if(b.action==="tool-suggestions")return{suggestions:suggest(row)};
 const filter=table+"?owner_id=eq."+own+"&organization_id=eq."+scope+"&mission_id=eq."+mission;
 if(b.action==="tool-grants")return{grants:await db(filter+"&select="+fields+"&order=created_at.desc&limit=50")};
 if(b.confirmed!==true)throw fail(400,"Explicit confirmation is required.");
 if(b.action==="tool-grant"){
  if(!approved(row))throw fail(409,"An approved mission is required.");
  if(b.toolId!==tool)throw fail(400,"Unknown tool.");
  const repo=resource(b.resource),grant=uuid(b.requestId);
  // The client-generated request ID prevents duplicate grants on uncertain retries.
  return{grant:exact(await db(table+"?select="+fields,"POST",{id:grant,owner_id:own,organization_id:scope,mission_id:mission,tool_id:tool,resource:repo}))};
 }
 const grant=uuid(b.grantId),match=filter+"&id=eq."+grant;
 if(b.action==="tool-revoke")return{grant:exact(await db(match+"&status=eq.ready&select="+fields,"PATCH",{status:"revoked",finished_at:new Date().toISOString()}))};
 if(b.action!=="tool-execute")throw fail(400,"Unknown tool action.");
 if(!approved(row))throw fail(409,"Mission approval is required for execution.");
 const claimed=exact(await db(match+"&status=eq.ready&expires_at=gt."+encodeURIComponent(new Date().toISOString())+"&select="+fields,"PATCH",{status:"claimed",claimed_at:new Date().toISOString()}));
 // The conditional write must succeed before any provider request. No automatic retry.
 let status="completed",receipt;
 try{if(claimed.tool_id!==tool)throw Error("unknown_tool");receipt={provider:"github",operation:"GET",result:await readMetadata(resource(claimed.resource),fetcher)}}catch{status="failed";receipt={provider:"github",operation:"GET",error:"Public repository lookup failed or response could not be verified."}}
 // If persistence fails, the grant stays claimed. Never repeat an uncertain request.
 const saved=exact(await db(match+"&status=eq.claimed&select="+fields,"PATCH",{status,receipt,finished_at:new Date().toISOString()}));
 return{grant:saved};
}
module.exports={actions,handle,registry};
