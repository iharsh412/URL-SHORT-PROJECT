const shortId = require("shortid");
const urlModel =  require("../model/url");

async function handleGenerateShortId(req,res){
   if(!req.body)res.status(400).json({msg:'url needed'});
   console.log(req.body,"req.body");
   try{
      const id = shortId();
      console.log("id",id)
      const instance =  await urlModel.create({
        short_id:id,
        url:req.body.url,
        valid_history:[]
      })
      res.status(200).json({msg:'created short id',instance});
    }catch(err){
      res.status(400).json({msg:'not created',error:err});
    }
};


async function handleGetRedirectToId(req,res){
  try{
    const data = await urlModel.findOneAndUpdate({short_id:req.params.id},{$push:{valid_history:{timestamp:Date.now()}}});
    res.redirect(data.url);
  }catch(err){
    res.status(400).json({msg:'Not find id',err});
  }


}

async function handleGetAnalyticsOfId(req,res){
  try{
    const data = await urlModel.findOne({short_id:req.params.id});
    console.log(data,"datasdfs")
    res.status(200).json({click:data.valid_history.length,analytics:data.valid_history});
  }catch(err){
    res.status(400).json({msg:'Not find id',err});
  }
}

module.exports = {handleGenerateShortId,handleGetRedirectToId,handleGetAnalyticsOfId};