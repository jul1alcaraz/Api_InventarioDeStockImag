import express from "express";
import { getCategories, createCategory, updateCategory, deleteCategory } from "../controllers/categoryController.js";

const router = express.Router();

router.get("/", getCategorias);
router.post("/", protect, admin, createCategoria);
router.put("/:id", protect, admin, updateCategoria);
router.delete("/:id", protect, admin, deleteCategoria);

export default router;
