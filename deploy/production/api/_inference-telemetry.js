"use strict";
// Queue priority is bounded: once a queued job is 3 minutes old it takes FIFO priority.
function priority(rows,now){return [...rows].sort((a,b)=>{const rank=r=>{const j=r.state.localInference;return !j||j.status!=="queued"?3:now-j.created>=180000?0:j.kind==="dialogue"?1:2};return rank(a)-rank(b)||(a.state.localInference?.created||0)-(b.state.localInference?.created||0)})}
function number(x,max=3600000){return Number.isSafeInteger(x)&&x>=0&&x<=max?x:null}
function metrics(j,result,route,now){
 const u=result?.usage||{},m=result?.metrics||{},out={totalMs:number(now-j.created),queueMs:j.claimedAt?number(j.claimedAt-j.created):null,firstReplyMs:j.firstReplyAt?number(j.firstReplyAt-j.created):null,providerMs:number(route==="local"?m.providerMs:j.fallbackAt?now-j.fallbackAt:null),promptTokens:number(u.prompt_tokens,2000000),completionTokens:number(u.completion_tokens,2000000),reasoningTokens:number(u.completion_tokens_details?.reasoning_tokens,2000000),transport:route==="local"&&["sse","buffered"].includes(m.transport)?m.transport:"buffered",thinkingRequested:typeof j.request?.thinking==="boolean"?j.request.thinking:null,thinkingOptionAccepted:route==="local"&&typeof m.thinkingOptionAccepted==="boolean"?m.thinkingOptionAccepted:null};
 out.tokensPerSecond=out.providerMs>0&&out.completionTokens!==null?Math.round(out.completionTokens*10000/out.providerMs)/10:null;return out
}
function record(s,j,result,route,now){const data=metrics(j,result,route,now);s.inferenceHistory=[...(s.inferenceHistory||[]),{id:j.id,kind:j.kind,provider:route,status:result?"completed":"failed",reason:j.reason||null,at:new Date(now).toISOString(),...data}].slice(-30);return data}
module.exports={priority,metrics,record};
