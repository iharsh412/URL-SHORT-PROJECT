const mongoose = require("mongoose");

const mongodbURL = 'mongodb://127.0.0.1:27017'

async function connectMongodb(filename) {
    return mongoose.connect(`${mongodbURL}/${filename}`);

}


module.exports = connectMongodb;