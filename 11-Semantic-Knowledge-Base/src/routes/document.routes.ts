import { Router } from "express";
import {
  createDocument,
  getDocument,
  updateDocument,
  deleteDocument
} from "../controllers/document.controller.js";

const router = Router();

router.post("/", createDocument);
router.get("/getDocs", getDocument);
router.patch("/:id",updateDocument)
router.delete("/:id", deleteDocument);

export default router;
