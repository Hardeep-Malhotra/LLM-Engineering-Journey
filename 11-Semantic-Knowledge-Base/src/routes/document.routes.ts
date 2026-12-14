import { Router } from "express";
import {
  createDocument,
  getDocument,
} from "../controllers/document.controller.js";

const router = Router();

router.post("/", createDocument);
router.get("/getDocs", getDocument);

export default router;
