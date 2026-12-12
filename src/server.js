import "dotenv/config";

import app from "./app.js";
import indexManager from "./service/index-manager.js";

const PORT = process.env.PORT || 5000;

try {
  await indexManager.build();

  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
} catch (error) {
  console.error("Failed to initialize search index:", error);
  process.exit(1);
}
