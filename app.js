const express = require('express');
const app = express();
const dbconect = require ('./config/db');
//const imagRoutes = require ('./routes/img')


app.use(express.json());
//app.use(imagRoutes);

console.log (dbconect)

dbconect().then(() => {
    app.listen(3000, (res)=> {
        console.log(res);
        console.log('el servidor esta corriendo en el puerto 3000');
    });
}).catch( err => {
    console.error('no se pudo iniciar el servidor a causa de la bd');
})

