import { Router } from "express";
import * as documentController from "../controllers/document.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { createDocumentSchema } from "../validators/document.validator.js";

const router = Router();

router.post(
  "/",
  validate(createDocumentSchema),
  documentController.createDocument,
);
router.get("/", documentController.getDocument);
router.get("/:id", documentController.getDocumentById);
router.delete("/:id", documentController.deleteDocument);

export default router;
