// create agent class and a pub-sub model, where events are 
import { agent } from "./agent";
import express from "express";

const app=express();

function main(){
    agent.send("hello");
}
main();
app.listen(3000,()=>{
    console.log("app is running at 3000")
})