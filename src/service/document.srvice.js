import * as documentRepository from "../repositories/document.repository.js";

export const createDocument = (data) => {
  return documentRepository.create(data);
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
    return await documentRepository.deleteById(id);
  } catch (error) {
    if (error.code === "p2025") {
      const notFoundError = new Error("Document not found");
      notFoundError.stausCode === 404;
      throw notFoundError;
    }
  }
};
