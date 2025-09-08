import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";


const app = express();
const port = 3001;
const __dirname = dirname(fileURLToPath(import.meta.url));
const todos =[];

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname + "/public"));



app.get("/",(req,res)=>{
    res.sendFile(__dirname + "/public/index.html");
});

app.post("/add",(req,res)=>{
    const task =(req.body.task || "").trim();
    if(task){
        todos.push(task);
        console.log("todo:",todos);
    }else{
        res.sendFile(__dirname + "/public/index.html");
    }
});

app.get("/todos",(req,res)=>{
    res.json(todos);
});


app.listen(port,()=>{
    console.log(`Server running on Port ${port}..`)
});