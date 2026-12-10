import { success } from "zod";
import * as documentService from "../service/document.srvice.js";

export const createDocument = async (req, res) => {
  const document = await documentService.createDocument(req.body);

  res.status(201).json({
    success: true,
    message: "Document created successfully",
    data: document,
  });
};

export const getDocument = async (req, res) => {
  const document = await documentService.getDocument();

  res.status(200).json({
    success: true,
    count: document.length,
    data: document,
  });
};

export const getDocumentById = async (req, res) => {
  const document = await documentService.findDocumentById(req.params.id);

  res.status(200).json({
    success: true,
    data: document,
  });
};

export const deleteDocument = async (req, res) => {
  const document = await documentService.deleteDocument(req.params.id);

  res.status(200).json({
    success: true,
    message: "Document deleted Successfully",
    data: document,
  });
};
