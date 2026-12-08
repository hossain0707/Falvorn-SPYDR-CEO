const {AsyncLocalStorage}=require("node:async_hooks");
function config(env){
 const mode=(env.SPYDR_MODEL_PROVIDER||"groq").trim().toLowerCase(),cloudModel=env.SPYDR_MODEL||"openai/gpt-oss-20b";
 if(mode==="groq")return{mode,valid:true,model:cloudModel};
 if(mode!=="local")return{mode:"invalid",valid:false,model:null,reason:"Unsupported provider selection."};
 const model=(env.SPYDR_LOCAL_MODEL||"").trim(),key=(env.SPYDR_LOCAL_API_KEY||"").trim(),cid=(env.SPYDR_LOCAL_CF_CLIENT_ID||"").trim(),secret=(env.SPYDR_LOCAL_CF_CLIENT_SECRET||"").trim(),url=(env.SPYDR_LOCAL_API_URL||"").trim(),m=url.match(/^https:\/\/((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62})\/v1\/chat\/completions$/i);
 if(!m||/\.(?:local|localhost|internal|lan|home|test|invalid|onion)$/i.test(m[1])||m[1].toLowerCase().endsWith(".trycloudflare.com"))return{mode,valid:false,model:null,reason:"Use a stable authenticated HTTPS endpoint ending in /v1/chat/completions."};
 if(!model||model.length>200||/[\x00-\x1f\x7f]/.test(model))return{mode,valid:false,model:null,reason:"Set the exact local model identifier."};
 if((!!cid!==!!secret)||(!key&&!cid)||[key,cid,secret].some(v=>v.length>4096||/[\r\n]/.test(v)))return{mode,valid:false,model:null,reason:"Set a local API token or a complete Cloudflare Access service-token pair."};
 const timeout=Math.max(1000,Math.min(20000,Number(env.SPYDR_LOCAL_TIMEOUT_MS)||15000));
 return{mode,valid:true,model,url,key,cid,secret,timeout,fallback:(env.SPYDR_LOCAL_FALLBACK||"true").toLowerCase()==="true",cloudReady:!!env.SPYDR_GROQ_API_KEY,cloudModel:"openai/gpt-oss-20b"};
}
function request(p,c){
 if(!c.valid||c.mode!=="local"||!Array.isArray(p.messages)||!p.messages.length||p.messages.some(m=>!["system","user","assistant"].includes(m.role)||typeof m.content!=="string"))throw Error("Unsupported request.");
 const max=Math.max(1,Math.min(8192,Number(p.max_completion_tokens||p.max_tokens)||4096));
 const body={model:c.model,messages:p.messages.map(m=>({role:m.role,content:m.content})),max_tokens:Math.floor(max),temperature:typeof p.temperature==="number"?p.temperature:0.3,stream:false};
 if(p.response_format?.type==="json_object")body.response_format={type:"json_object"};else if(p.response_format?.type==="json_schema")body.response_format=p.response_format;
 const headers={"Content-Type":"application/json",Accept:"application/json"};
 if(c.key)headers.Authorization="Bearer "+c.key;
 if(c.cid){headers["CF-Access-Client-Id"]=c.cid;headers["CF-Access-Client-Secret"]=c.secret}return{url:c.url,body,headers};
}
function assess(r,j,structured){
 if(!r.ok)return "local_http_"+r.status;
 const c=j?.choices?.[0],v=c?.message?.content;
 if(c?.finish_reason==="length")return"local_truncated";
 if(c?.finish_reason==="content_filter")return"local_filtered";
 if(typeof v!=="string"||!v.trim())return"local_empty";
 if(structured){try{const o=JSON.parse(v);if(!o||typeof o!=="object"||Array.isArray(o))return"local_invalid_json"}catch{return"local_invalid_json"}}
 return null;
}
function status(c){return{provider:c.mode,model:c.model,configured:c.valid,connectionVerified:false,reason:c.valid?(c.mode==="local"?"Configured; live inference required to verify connection.":"Cloud provider selected."):c.reason,automaticFallback:c.mode==="local"&&c.valid&&c.fallback&&c.cloudReady,fallbackModel:c.mode==="local"?"openai/gpt-oss-20b":null,localTimeoutMs:c.mode==="local"?c.timeout:null,scope:"administrator deployment"}}
const scope=new AsyncLocalStorage(),nativeFetch=globalThis.fetch.bind(globalThis),target="https://api.groq.com/openai/v1/chat/completions";const reject=(code,message)=>Response.json({error:{message}},{status:code});
globalThis.fetch=async(input,init)=>{const c=scope.getStore();if(!c||c.mode==="groq"||input!==target||init?.method!=="POST")return nativeFetch(input,init);
 if(!c.valid)return reject(503,"Local provider is not configured.");let original,p;try{original=JSON.parse(init.body);p=request(original,c)}catch{return reject(400,"Unsupported local model request.")}
 let reason="local_connection_failed",r,j;try{const deadline=AbortSignal.timeout(c.timeout),signal=init.signal?AbortSignal.any([deadline,init.signal]):deadline;r=await nativeFetch(p.url,{method:"POST",headers:p.headers,body:JSON.stringify(p.body),redirect:"error",signal});if(r.ok){try{j=await r.clone().json()}catch{}}reason=assess(r,j,!!p.body.response_format);if(!reason){console.info("SPYDR_MODEL_ROUTE",JSON.stringify({provider:"local",model:c.model,status:r.status}));return r}}catch(e){reason=e.name==="TimeoutError"||e.name==="AbortError"?"local_timeout":"local_connection_failed"}
 console.warn("SPYDR_MODEL_ROUTE",JSON.stringify({provider:"local",model:c.model,reason,fallback:!!(c.fallback&&c.cloudReady)}));
 if(reason==="local_filtered")return reject(422,"Local model declined this request.");
 if(!c.fallback||!c.cloudReady)return reject(502,"Local model unavailable; cloud fallback disabled or not configured.");
 if(init.signal?.aborted)return reject(504,"Model step deadline exceeded before fallback.");
 const body={...original,model:c.cloudModel,stream:false,reasoning_effort:"low",include_reasoning:false};delete body.reasoning_format;
 if(!body.max_completion_tokens&&body.max_tokens){body.max_completion_tokens=body.max_tokens;delete body.max_tokens}
 console.info("SPYDR_MODEL_ROUTE",JSON.stringify({provider:"groq",model:c.cloudModel,fallbackFrom:reason}));
 return nativeFetch(target,{...init,body:JSON.stringify(body),redirect:"error"});
};
function wrap(handler){return(req,res)=>scope.run(config(process.env),()=>{const c=scope.getStore(),old=res.json.bind(res);res.json=function(body){if(req.method==="GET"&&req.query?.action==="health"&&body&&typeof body==="object"){body={...body,modelProvider:status(c)};if(c.mode!=="groq"){body.model=c.model;if(!c.valid)body.ready=false}}return old(body)};return handler(req,res)})}
module.exports={wrap,config,request,assess,status};