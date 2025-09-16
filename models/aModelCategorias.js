const AModelCategoria = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    subcategorias: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Subcategory" },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Category", AModelCategoria);