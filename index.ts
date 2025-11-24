// Importamos la instancia de Firestore que configuramos en db.ts.
import {firestore, rtdb } from "./db";
import  express from "express";
import {json} from "body-parser";
import { v4 as uuidv4 } from 'uuid';
import cors from "cors";

const port = 3000;
const app = express();
// const userCollection = firestore.collection('users');


app.use(json());
app.use(cors());

// class User{
//     products:[{}];
// }
//"POST" es para crear 
app.post("/chatroom", function (req,res){
    const id = uuidv4(); // Generamos un nuevo "id"
    const charRoomRef = rtdb.ref("/chatrooms/" + id);
    charRoomRef.set({
        type: "chatroom",
    },function(){
        res.json({
            id // es to es igual a "id:"
        });
    }) //seteamos el id
});

app.get("/messages/", function (req,res){
    res.json(["todos los usuarios"]);
});

// Iniciamos el servidor para que escuche peticiones en el puerto definido.
app.listen(port, ()=>{
    console.log(`Example app listening at http://localhost:${port}`)
})