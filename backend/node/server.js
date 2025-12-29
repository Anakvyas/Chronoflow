import express from 'express';
import http from 'http';
import {Server} from 'socket.io'

const app = express();

const server = http.createServer(app);

const io = new Server(server,{
    cors:{
        origin:"*",
    }
});

io.on('connection',(socket)=>{
    console.log("socket is running and client id is :: "+socket.id);

    socket.on('sendInput',(data)=>{
        console.log("data receive",data);
    })

    socket.on('disconnect',()=>{
        console.log("socket id"+socket.id+" disconnect ");
    })
})


const PORT = 3000;
server.listen(PORT,()=>{
    console.log("PORT IS RUNNING ON "+PORT)
})