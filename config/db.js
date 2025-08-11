const mongoose = require('mongoose');
const dbconect = async ()=> {
    try {
        await mongoose.connect("mongodb://localhost:27017/bDInventarioDeStock");
        console.log('conexion exitosa');
    } catch (error) {
        console.error('Error en la conexion a la bd', error);
        process.exit(1);
        
    }
};

module.exports = dbconect;