const mongoose = require("mongoose");

const CModelCarrusel = new mongoose.Schema({
  nombre: { type: String, required: true },
  categoria: { type: String },
   subcategoria: { type: mongoose.Schema.Types.ObjectId, ref: "Subcategory" },
  edadAproximadaPt: { type: Number },
  fechaIngreso: { type: Date, default: Date.now },
  autor: { type: String },
});
module.exports = mongoose.model("Carrusel", CModelCarrusel);