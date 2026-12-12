import { tokenize } from "./tokenizer.js";

export class InvertedIndex {
  #postings = new Map();
  #documents = new Map();

  // Add a document to the index.
  addDocument(document) {
    if (!document || typeof document.id !== "string" || !document.id.trim()) {
      throw new TypeError("A valid document ID is required");
    }

    if (
      typeof document.title !== "string" ||
      typeof document.content !== "string"
    ) {
      throw new TypeError("Document title and content must be strings");
    }

    // If this document already exists, remove its old index entries.
    this.removeDocument(document.id);

    // Combine title and content before tokenization.
    const text = `${document.title} ${document.content}`;

    const tokens = tokenize(text);

    // Keep track of the unique terms in this document.
    const uniqueTerms = new Set(tokens);

    // Build the posting lists.
    tokens.forEach((term, position) => {
      if (!this.#postings.has(term)) {
        this.#postings.set(term, new Map());
      }

      const postingList = this.#postings.get(term);

      if (!postingList.has(document.id)) {
        postingList.set(document.id, {
          termFrequency: 0,
          positions: [],
        });
      }

      const posting = postingList.get(document.id);

      posting.termFrequency++;
      posting.positions.push(position);
    });

    // Store document information for later retrieval and ranking.
    this.#documents.set(document.id, {
      data: { ...document },
      length: tokens.length,
      terms: uniqueTerms,
    });

    return document.id;
  }

  // Remove a document and its index entries.
  removeDocument(documentId) {
    const record = this.#documents.get(documentId);

    if (!record) {
      return false;
    }

    for (const term of record.terms) {
      const postingList = this.#postings.get(term);

      postingList.delete(documentId);

      // Remove terms that no longer belong to any document.
      if (postingList.size === 0) {
        this.#postings.delete(term);
      }
    }

    this.#documents.delete(documentId);

    return true;
  }

  // Return all documents containing a term.
  getPostings(term) {
    const postingList = this.#postings.get(term);

    if (!postingList) {
      return [];
    }

    return Array.from(postingList, ([documentId, posting]) => ({
      documentId,
      termFrequency: posting.termFrequency,
      positions: [...posting.positions],
    }));
  }

  // Number of occurrences of a term in one document.
  getTermFrequency(term, documentId) {
    return this.#postings.get(term)?.get(documentId)?.termFrequency ?? 0;
  }

  // Number of documents containing a term.
  getDocumentFrequency(term) {
    return this.#postings.get(term)?.size ?? 0;
  }

  // Retrieve an indexed document.
  getDocument(documentId) {
    const record = this.#documents.get(documentId);

    return record ? { ...record.data } : null;
  }

  // Number of tokens in one document.
  getDocumentLength(documentId) {
    return this.#documents.get(documentId)?.length ?? 0;
  }

  // Number of indexed documents.
  getDocumentCount() {
    return this.#documents.size;
  }

  // Average number of tokens per document.
  getAverageDocumentLength() {
    if (this.#documents.size === 0) {
      return 0;
    }

    let totalLength = 0;

    for (const record of this.#documents.values()) {
      totalLength += record.length;
    }

    return totalLength / this.#documents.size;
  }

  // Number of unique terms in the entire index.
  getVocabularySize() {
    return this.#postings.size;
  }

  // Remove everything from the index.
  clear() {
    this.#postings.clear();
    this.#documents.clear();
  }
}
