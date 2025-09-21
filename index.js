const express = require("express");
const connectMongodb = require("./connection/connect")
const urlRouter =   require("./route/url")

const app = express();
const PORT = 8001;

connectMongodb("url")
.then(()=>{console.log("mongodb connect")})
.catch((err)=>{console.log("Error",err)});

app.use(express.json());

app.use("/url",urlRouter);




app.listen(PORT, () => { console.log("Server Started") });



