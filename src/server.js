import "dotenv/config";
import app from "./app.js";
import prisma from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await prisma.$connect();
  app.listen(PORT, () => {
    console.log(`The server is listening on port: ${PORT}`);
  });
};

startServer();
