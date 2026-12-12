import * as documentRepository from "../repositories/document.repository.js";
import indexManager from "./index-manager.js";
export const createDocument = async (data) => {
  const document = await documentRepository.create(data);
  indexManager.addDocument(document);

  return document;
};

export const getDocument = () => {
  return documentRepository.findAll();
};

export const findDocumentById = async (id) => {
  const document = await documentRepository.findById(id);

  if (!document) {
    const error = new Error("Document is not found");
    error.stausCode = 404;
    throw error;
  }

  return document;
};

export const deleteDocument = async (id) => {
  try {
    const document = await documentRepository.deleteById(id);
    indexManager.removeDocument(document);
    return document;
  } catch (error) {
    if (error.code === "p2025") {
      const notFoundError = new Error("Document not found");
      notFoundError.stausCode === 404;
      throw notFoundError;
    }
  }
};
