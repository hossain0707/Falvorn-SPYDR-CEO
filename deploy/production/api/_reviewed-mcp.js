"use strict";
// Controlled MCP sandbox transport. A reviewed server and fixed schema, never an
// arbitrary model-selected endpoint, arbitrary operation, credential or command.
const crypto=require("node:crypto"),VERSION="2026-07-28",name="lookup_public_record";
function settings(env=process.env){if(env.SPYDR_ENABLE_MCP_SANDBOX!=="true")throw Error("MCP sandbox disabled");const u=new URL(env.SPYDR_MCP_SANDBOX_URL||"");if(u.protocol!=="https:"||u.username||u.password||u.port||u.search||u.hash||u.hostname!==env.SPYDR_MCP_SANDBOX_HOST||!u.hostname.includes(".")||/^\d|^\[|localhost|\.local$/.test(u.hostname)||u.pathname!=="/mcp")throw Error("Invalid reviewed MCP endpoint");return u.href}
function configured(){try{settings();return true}catch{return false}}
function resource(v){if(typeof v!=="string"||!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$/.test(v))throw Object.assign(Error("Use a reviewed public-record key."),{status:400});return v}
const schema={type:"object",properties:{resource:{type:"string",maxLength:80}},required:["resource"],additionalProperties:false};
function canonical(x){if(Array.isArray(x))return x.map(canonical);if(x&&typeof x==="object")return Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])]));return x}
function matchesSchema(x){return JSON.stringify(canonical(x))===JSON.stringify(canonical(schema))}
async function readText(res){if(!res.ok||!res.body)throw Error("MCP response failed");const reader=res.body.getReader();let size=0,parts=[];try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>65536){await reader.cancel();throw Error("MCP response too large")}parts.push(Buffer.from(value))}}finally{reader.releaseLock()}return Buffer.concat(parts).toString("utf8")}
async function rpc(endpoint,method,params,fetcher){
 const id=crypto.randomUUID(),metadata={"io.modelcontextprotocol/protocolVersion":VERSION,"io.modelcontextprotocol/clientInfo":{name:"SPYDR CEO",version:"0.3.0"},"io.modelcontextprotocol/clientCapabilities":{}};
 const res=await fetcher(endpoint,{method:"POST",redirect:"error",signal:AbortSignal.timeout(8000),headers:{"Content-Type":"application/json",Accept:"application/json, text/event-stream","MCP-Protocol-Version":VERSION,"Mcp-Method":method,...(method==="tools/call"?{"Mcp-Name":name}:{})},body:JSON.stringify({jsonrpc:"2.0",id,method,params:{...params,_meta:metadata}})});
 const type=String(res.headers.get("content-type")||"").split(";")[0].trim(),body=await readText(res);let result;
 if(type==="application/json")result=JSON.parse(body);
 else if(type==="text/event-stream"){const events=body.replace(/\r\n/g,"\n").split("\n\n");for(const event of events){const data=event.split("\n").filter(l=>l.startsWith("data:")).map(l=>l.slice(5).replace(/^ /,"")).join("\n");if(!data)continue;const item=JSON.parse(data);if(item.id===id){if(result)throw Error("Multiple MCP final responses");result=item}else if(item.id!==undefined||typeof item.method!=="string"||!item.method.startsWith("notifications/"))throw Error("Unexpected MCP message")}}
 else throw Error("Unsupported MCP transport");
 if(result?.jsonrpc!=="2.0"||result.id!==id||result.error||!result.result||typeof result.result!=="object")throw Error("MCP response mismatch");
 return result.result
}
async function execute(v,fetcher=fetch,env=process.env){
 const endpoint=settings(env),key=resource(v),list=await rpc(endpoint,"tools/list",{},fetcher);
 if(list.resultType!=="complete"||list.nextCursor||!Array.isArray(list.tools)||list.tools.length>100)throw Error("Unsupported MCP discovery response");
 const tools=list.tools.filter(t=>t?.name===name);if(tools.length!==1||!matchesSchema(tools[0].inputSchema))throw Error("MCP tool schema changed; review required");
 const r=await rpc(endpoint,"tools/call",{name,arguments:{resource:key}},fetcher);
 if(r.resultType!=="complete"||r.isError===true||!r.structuredContent||r.structuredContent.resource!==key||typeof r.structuredContent.summary!=="string")throw Error("MCP result not verified");
 return{resource:key,summary:r.structuredContent.summary.slice(0,800),observedAt:new Date().toISOString()}
}
module.exports={configured,resource,execute,schema,name};
