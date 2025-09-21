const mongoose  =  require("mongoose");

const urlSchema =  new mongoose.Schema({
    url:{
        type:String,
        required:true,
    },
    short_id:{
        type:String,
        required:true,
        unique:true
    },
    valid_history:[{timestamp:Number}]

},{timestamps:true});

const urlModel = mongoose.model("url",urlSchema);

module.exports = urlModel;