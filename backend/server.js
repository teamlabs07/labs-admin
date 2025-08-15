import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import s3Routes from "./routes/s3.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use("/api/s3", s3Routes);

app.get("/", (req, res) => {
  res.send("S3 Upload Backend Running ✅");
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
