const provider=require("./_model-provider"),durable=require("./nexus2");const cloud=provider.wrap(require("./_provider-nexus"));module.exports=(req,res)=>durable.dispatch(req,res,"legacy",cloud);
