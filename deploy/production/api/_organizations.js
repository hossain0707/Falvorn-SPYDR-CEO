"use strict";
// OS02 foundation: explicit owner-bound workspace registry and scoped draft APIs.
const {randomUUID}=require("node:crypto");
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const kinds=new Set(["business","software","research","idea","other"]);
const fail=(status,message)=>Object.assign(new Error(message),{status});
const id=v=>{if(typeof v!=="string"||!UUID.test(v))throw fail(400,"Invalid workspace ID.");return v.toLowerCase()};
function text(v,min,max){if(typeof v!=="string"||v.trim().length<min||v.trim().length>max)throw fail(400,"Invalid text length.");return v.trim()}
const actions=new Set(["organization-list","organization-create","organization-missions","organization-draft"]);
const fields="id,name,kind,goal,created_at,local_daily_limit,cloud_daily_limit,permissions";
function limit(v,fallback,min,max){if(v===undefined)return fallback;if(!Number.isInteger(v)||v<min||v>max)throw fail(400,"Invalid workspace inference budget.");return v}
function publicMission(r){return{id:r.id,state:r.state,version:r.version,updated_at:r.updated_at}}
function inherit(parent,child){if(parent.organizationId!==undefined)child.organizationId=id(parent.organizationId);return child}
async function membership(db,owner,scope){
 const own=id(owner),key=id(scope);
 const records=await db("spydr_v2_organizations?id=eq."+key+"&owner_id=eq."+own+"&select="+fields+"&limit=1");
 if(!Array.isArray(records)||records[0]?.id!==key)throw fail(404,"Workspace not found.");
 return records[0];
}
// The same owner may deliberately use the portfolio, but a mission action must
// identify its exact workspace. Missing scope never authorizes a scoped mission.
async function assertMissionScope(db,owner,row,requested){
 const actual=row.state?.organizationId;
 if(actual===undefined){if(requested!=null)throw fail(404,"Mission not found in workspace.");return}
 if(requested==null||id(requested)!==id(actual))throw fail(404,"Mission not found in workspace.");
 await membership(db,owner,actual);
}
async function handle(db,owner,b){
 const own=id(owner);
 if(b.action==="organization-list"){
  const rows=await db("spydr_v2_organizations?owner_id=eq."+own+"&select="+fields+"&order=created_at.desc&limit=100");
  return{organizations:rows};
 }
 if(b.action==="organization-create"){
  if(b.confirmed!==true)throw fail(400,"Confirm workspace creation.");
  if(!kinds.has(b.kind))throw fail(400,"Invalid workspace kind.");
  const record={id:randomUUID(),owner_id:own,name:text(b.name,2,120),kind:b.kind,goal:text(b.goal,10,3000),local_daily_limit:limit(b.localDailyLimit,100,1,1000),cloud_daily_limit:limit(b.cloudDailyLimit,3,0,10)};
  const rows=await db("spydr_v2_organizations?select="+fields,"POST",record);
  if(!Array.isArray(rows)||rows.length!==1||rows[0].id!==record.id)throw fail(503,"Workspace creation outcome uncertain; refresh list.");
  return{organization:rows[0]};
 }
 if(!actions.has(b.action))throw fail(400,"Unknown workspace operation.");
 const scope=id(b.organizationId);
 await membership(db,own,scope);
 if(b.action==="organization-missions"){
  const rows=await db("spydr_v1_missions?owner_id=eq."+own+"&state->>organizationId=eq."+scope+"&select=id,state,version,updated_at&order=updated_at.desc&limit=30");
  return{missions:rows.filter(r=>r.state?.organizationId===scope).map(publicMission)};
 }
 if(b.confirmed!==true)throw fail(400,"Confirm creation of a workspace draft.");
 const state={organizationId:scope,title:text(b.title,4,140),objective:text(b.objective,10,3000),status:"draft",summary:null,tasks:[],decision:null,active:null,events:[{at:new Date().toISOString(),message:"Human created a scoped draft; execution not authorized."}],error:null};
 const created=await db("rpc/spydr_v1_create_mission","POST",{p_owner:own,p_state:state});
 if(created===null)throw fail(409,"Owner mission limit reached.");
 if(typeof created!=="string"||!UUID.test(created))throw fail(503,"Draft creation outcome uncertain; refresh workspace.");
 return{id:created,state};
}
module.exports={actions,handle,inherit,membership,assertMissionScope};
