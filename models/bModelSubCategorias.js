const BModelSubCategorias = new mongoose.Schema({
    nombre: { type: String, required: true },
    categoria: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    imagenes: [{ type: mongoose.Schema.Types.ObjectId, ref: "Image" }]
}, { timestamps: true });

export default BModelSubCategorias