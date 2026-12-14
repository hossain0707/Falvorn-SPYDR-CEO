"use strict";
// Registered, reviewed adapters only. Untrusted model values never determine host,
// HTTP method, credential, arbitrary headers, or response extraction.
const fail=(status,message)=>Object.assign(Error(message),{status});
const git="github.public_repository_metadata",npm="npm.public_package_metadata",doi="crossref.public_doi_metadata",calendar="google.calendar_list_summary",mcpId="mcp.reviewed_public_lookup";
const connections=require("./_customer-connections"),mcp=require("./_reviewed-mcp");
const count=v=>Number.isSafeInteger(v)&&v>=0?v:null;
function repository(v){if(typeof v!=="string"||!/^[A-Za-z0-9][A-Za-z0-9-]{0,38}\/[A-Za-z0-9_.-]{1,100}$/.test(v)||[".",".."].includes(v.split("/")[1]))throw fail(400,"Use an exact GitHub owner/repository name.");return v.toLowerCase()}
function packageName(v){if(typeof v!=="string"||v.length>120||! /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/.test(v))throw fail(400,"Use an exact lowercase npm package name.");return v}
function doiName(v){if(typeof v!=="string"||v.length>160||!/^10\.\d{4,9}\/[A-Za-z0-9._;()/:+-]+$/.test(v)||v.split("/").some(x=>[".",".."].includes(x)))throw fail(400,"Use an exact DOI such as 10.1000/example.");return v.toLowerCase()}
function label(v,max=200){return typeof v==="string"?v.slice(0,max):null}
const adapters=new Map([
 [git,{id:git,label:"GitHub public repository metadata",resourceHint:"owner/repository",normalize:repository,url:r=>"https://api.github.com/repos/"+r,headers:{Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"},project:(x,r)=>{if(x.private!==false||typeof x.full_name!=="string"||x.full_name.toLowerCase()!==r)throw Error("resource mismatch");return{repository:r,url:"https://github.com/"+r,stars:count(x.stargazers_count),forks:count(x.forks_count),openIssues:count(x.open_issues_count),archived:x.archived===true}}}],
 [npm,{id:npm,label:"npm public package metadata",resourceHint:"package or @scope/package",normalize:packageName,url:r=>"https://registry.npmjs.org/"+encodeURIComponent(r)+"/latest",project:(x,r)=>{if(x.name!==r||typeof x.version!=="string")throw Error("resource mismatch");return{package:r,version:label(x.version,80),license:label(x.license,80),dependencyCount:Object.keys(x.dependencies||{}).length}}}],
 [doi,{id:doi,label:"Crossref public research DOI metadata",resourceHint:"10.xxxx/article",normalize:doiName,url:r=>"https://api.crossref.org/works/"+encodeURIComponent(r),project:(x,r)=>{const m=x.message;if(typeof m?.DOI!=="string"||m.DOI.toLowerCase()!==r)throw Error("resource mismatch");return{doi:r,title:label(m.title?.[0],400),publicationYear:count(m.published?.["date-parts"]?.[0]?.[0]),citationCount:count(m["is-referenced-by-count"]),type:label(m.type,80)}}}]
]);
const registry=Object.freeze([...adapters.values()].map(a=>Object.freeze({id:a.id,label:a.label,resourceHint:a.resourceHint,risk:"external-read",authorization:"One confirmed exact-resource read; expires in ten minutes",externalWrites:false})));
function available(){return [...registry,...(connections.configured()?[{id:calendar,label:"Google Calendar list summary (customer account, Qwen only)",resourceHint:"Active connection ID",risk:"private-read",authorization:"Separate account consent and one exact-connection grant; local-model processing only",externalWrites:false}]:[]),...(mcp.configured()?[{id:mcpId,label:"Reviewed MCP public lookup",resourceHint:"Public record key",risk:"external-read",authorization:"One reviewed exact-resource lookup; no arbitrary server",externalWrites:false}]:[])]}
function isPrivate(id){return id===calendar}

function normalize(id,v){if(id===calendar){if(!connections.configured()||typeof v!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v))throw fail(400,"Use an active customer calendar connection ID.");return v.toLowerCase()}if(id===mcpId){if(!mcp.configured())throw fail(503,"Reviewed MCP sandbox is disabled.");return mcp.resource(v)}const a=adapters.get(id);if(!a)throw fail(400,"Unknown tool.");return a.normalize(v)}
async function execute(id,v,fetcher=fetch,context={}){
 const resource=normalize(id,v);if(id===calendar)return connections.calendarSummary(context.db,context.owner,context.workspace,resource,fetcher);if(id===mcpId)return mcp.execute(resource,fetcher);const a=adapters.get(id);
 const res=await fetcher(a.url(resource),{method:"GET",redirect:"error",signal:AbortSignal.timeout(8000),headers:{Accept:"application/json","User-Agent":"Falvorn-SPYDR-OS03",...a.headers}});
 if(!res.ok||!res.body)throw Error("provider response failed");
 const reader=res.body.getReader();let size=0,parts=[];
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>262144){await reader.cancel();throw Error("response too large")}parts.push(Buffer.from(value))}}finally{reader.releaseLock()}
 const x=JSON.parse(Buffer.concat(parts).toString("utf8")),result=a.project(x,resource);
 return{...result,observedAt:new Date().toISOString()};
}
module.exports={registry,available,isPrivate,normalize,execute,git,npm,doi,calendar,mcpId};
