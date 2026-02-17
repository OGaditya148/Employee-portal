const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const apiRouter = require("./api/apiRouter");
const hostname = "127.0.0.1";
const port = 3000;

const jsonParser = bodyParser.json();
const urlEncodedParser = bodyParser.urlencoded({extended:false});
app.use(jsonParser);
app.use(urlEncodedParser);
app.use(cors());
app.use("/api",apiRouter);

app.get("/",(request,response)=>{
    response.send(`<h4>Welcome Everyone!..</h4>`);
});

app.listen(port,hostname,()=>{
    console.log(`Server is running at http://${hostname}:${port}`);
});