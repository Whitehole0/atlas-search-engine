import prisma from "../config/db.js";
import { InvertedIndex } from "../algorithms/inverted-index.js";

class IndexManager {
  constructor() {
    this.index = new InvertedIndex();
    this.isReady = false;
  }

  async build() {
    console.log("Building search index...");

    // Fetch documents from PostgreSQL.
    const documents = await prisma.document.findMany({
      select: {
        id: true,
        title: true,
        content: true,
        url: true,
        category: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    // Build a separate index first.
    const newIndex = new InvertedIndex();

    for (const document of documents) {
      newIndex.addDocument(document);
    }

    // Replace the old index only after successful construction.
    this.index = newIndex;
    this.isReady = true;

    console.log(`Search index built: ${documents.length} documents`);

    return documents.length;
  }

  addDocument(document) {
    if (!this.isReady) {
      throw new Error("Search index is not ready");
    }

    this.index.addDocument(document);
  }

  removeDocument(documentId) {
    if (!this.isReady) {
      throw new Error("Search index is not ready");
    }

    return this.index.removeDocument(documentId);
  }

  getIndex() {
    if (!this.isReady) {
      throw new Error("Search index is not ready");
    }

    return this.index;
  }
}

const indexManager = new IndexManager();

export default indexManager;
