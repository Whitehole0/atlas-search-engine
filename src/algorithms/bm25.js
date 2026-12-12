import { tokenize } from "./tokenizer.js";

export class BM25 {
  constructor(index, options = {}) {
    if (!index) {
      throw new TypeError("An inverted index is required");
    }

    const { k1 = 1.2, b = 0.75 } = options;

    if (!Number.isFinite(k1) || k1 <= 0) {
      throw new RangeError("k1 must be a positive number");
    }

    if (!Number.isFinite(b) || b < 0 || b > 1) {
      throw new RangeError("b must be between 0 and 1");
    }

    this.index = index;
    this.k1 = k1;
    this.b = b;
  }

  // Calculate the inverse document frequency.
  calculateIDF(term) {
    const totalDocuments = this.index.getDocumentCount();
    const documentFrequency = this.index.getDocumentFrequency(term);

    if (totalDocuments === 0 || documentFrequency === 0) {
      return 0;
    }

    return Math.log(
      1 +
        (totalDocuments - documentFrequency + 0.5) / (documentFrequency + 0.5),
    );
  }

  // Calculate the relevance score of one document.
  scoreDocument(queryTerms, documentId) {
    const totalDocuments = this.index.getDocumentCount();
    const averageLength = this.index.getAverageDocumentLength();
    const documentLength = this.index.getDocumentLength(documentId);

    if (totalDocuments === 0 || averageLength === 0 || documentLength === 0) {
      return 0;
    }

    let score = 0;

    for (const term of queryTerms) {
      const termFrequency = this.index.getTermFrequency(term, documentId);

      if (termFrequency === 0) {
        continue;
      }

      const idf = this.calculateIDF(term);

      const lengthNormalization =
        1 - this.b + this.b * (documentLength / averageLength);

      const termScore =
        idf *
        ((termFrequency * (this.k1 + 1)) /
          (termFrequency + this.k1 * lengthNormalization));

      score += termScore;
    }

    return score;
  }

  // Find candidates and return them in relevance order.
  search(query) {
    const queryTerms = [...new Set(tokenize(query))];

    if (queryTerms.length === 0) {
      return [];
    }

    const candidates = new Set();

    // Retrieve documents containing at least one query term.
    for (const term of queryTerms) {
      const postings = this.index.getPostings(term);

      for (const posting of postings) {
        candidates.add(posting.documentId);
      }
    }

    const results = [];

    // Calculate each candidate's BM25 score.
    for (const documentId of candidates) {
      const score = this.scoreDocument(queryTerms, documentId);

      const document = this.index.getDocument(documentId);

      if (document) {
        results.push({
          documentId,
          score,
          document,
        });
      }
    }

    // Highest relevance score comes first.
    results.sort((a, b) => {
      return b.score - a.score || a.documentId.localeCompare(b.documentId);
    });

    return results;
  }
}
