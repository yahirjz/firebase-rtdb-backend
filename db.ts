// Importamos el SDK de Firebase Admin para poder interactuar con los servicios de Firebase desde el backend.
import * as admin from"firebase-admin";



import  * as serviceAccount  from "./key.json";


admin.initializeApp({
  credential: admin.credential.cert(serviceAccount as any),
  databaseURL: "https://mwf-back-default-rtdb.firebaseio.com",
});


const firestore = admin.firestore();
const rtdb = admin.database(); // leer, escribir, actualizar y borrar datos en tu Firebase Realtime Database. 

export{ firestore, rtdb };
