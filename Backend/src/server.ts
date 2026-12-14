
import express from "express";
import { prisma } from "./config/prisma";


const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Anan Schools API is running!"
  });
});

app.get("/test-db", async (req, res) => {
  try {
    await prisma.$connect();

    res.json({
      message: "PostgreSQL connected successfully!"
    });
  } catch (error) {
    res.status(500).json({
      message: "Database connection failed",
      error
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
