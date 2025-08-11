const mongoose = require("mongoose");

//definir esquema de libros

const imagModel = new mongoose.Schema({
  nombre: { type: String, required: true },
  descripcion: { type: String },
  cantidad: { type: Number, required: true },
  categoria: { type: String },
  fechaIngreso: { type: Date, default: Date.now },
  autor: { type: String },
});

const ModelImag = mongoose.model ("imagenes", imagModel);
module.exports = ModelImag;