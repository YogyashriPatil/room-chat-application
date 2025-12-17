import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({port: 8080})

interface User {
    socket: WebSocket;
    room:string
}
let userCount = 0;
let allSockets:User[] = [] ;

wss.on("connection",(socket) => {

    
    socket.on("message", (message) => {
        // {type: "join"}
        const parsedMessage = JSON.parse(message as unknown as string);
        if(parsedMessage.type == "join"){
            console.log("user joinded room "+parsedMessage.payload.roomId)
            allSockets.push({
                socket,
                room: parsedMessage.payload.roomId
            })
        }
        if(parsedMessage.type == "chat"){
            // const currentUserRoom = allSockets.find((x) => x.socket == socket)
            console.log("user want to chat ")
            let currentuserRoom = null;
            for(let i = 0;i<allSockets.length;i++){
                if(allSockets[i]?.socket == socket){
                    currentuserRoom = allSockets[i]?.room
                }
            }

            for(let i=0;i < allSockets.length;i++){
                if(allSockets[i]?.room == currentuserRoom){
                    allSockets[i]?.socket.send(parsedMessage.payload.message)
                }
            }
        }
    })
})


