const express = require("express");
const router = express.Router();

const ModelImag = require("../models/imagModel");
const { model } = require("mongoose");

router.get("/imag", async (req, res) => {
  try {
    const imag = await ModelImag.find();
    res.status(200).send(imag);
  } catch (error) {
    res.status(500).send({ mensaje: "error al obtener los libros", error });
  }
});

//obtener una imag ID
router.get("/imag/:id", async (req, res) => {
  try {
    const imag = await ModelImag.findById(req.params.id);
    if (!imag) {
      return res.status(404).send({ mensaje: "imagen no encontrada" });
    }
    res.status(200).send(imag);
  } catch (error) {
    res.status(500).send({ mensaje: "error en obtener la imagen", error });
  }
});

//crear una imag por ID
router.post("/imag", async (req, res) => {
  const body = req.body;
  try {
    const nuevaImag = await ModelImag.create(body);
    res.status(201).send(nuevaImag);
  } catch (error) {
    res.status(400).send(error);
  }
});

//actualizar una imag por ID
router.put("/imag/:id", async (req, res) => {
  try {
    const actualizarImag = await ModelImag.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidator: true }
    );
    if (!actualizarImag) {
      return res.status(404).send({ mensaje: "Imagen no encontrada" });
    }
    res.status(200).send(actualizarImag);
  } catch (error) {
    res.status(400).send({ mensaje: "error al actualizar la imagen", error });
  }
});

//borrar una imag por ID
router.delete("/imag/:id", async (req, res) => {
  try {
    const eliminarImag = await ModelImag.findByIdAndDelete(req.params.id);
    if (!eliminarImag) {
      return res.status(404).send({ mensaje: "Imagen no encontrada" });
    }
    res.status(200).send({ mensaje: "imagen eliminada" });
  } catch (error) {
    res.status(500).send({ mensaje: "error al eliminar la imagen", error });
  }
});

//endpoints de negocio - obtener por categoria
router.get("/imag/categoria/:categoria", async (req, res) => {
  try {
    const imag = await ModelImag.find({ categoria: req.params.categoria });

    if (!imag || imag.length === 0) {
      return res.status(404).send({ mensaje: "imagenes no encontradas" });
    }
    res.status(200).send(imag);
  } catch (error) {
    res.status(500).send({ mensaje: "error en obtener las imagenes", error });
  }
});

module.exports = router;
