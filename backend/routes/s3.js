import express from "express";
import { generatePresignedUrl, deleteFileFromS3 } from "../lib/s3.js";

const router = express.Router();

router.post("/generate-url", async (req, res) => {
  try {
    const { key, contentType } = req.body;

    if (!key || !contentType) {
      return res.status(400).json({ error: "Missing key or contentType" });
    }

    const { uploadUrl, fileUrl } = await generatePresignedUrl(key, contentType);

    res.json({ uploadUrl, fileUrl });
  } catch (error) {
    console.error("S3 Upload URL error:", error);
    res.status(500).json({ error: "Failed to generate upload URL" });
  }
});

router.delete("/delete-file", async (req, res) => {
  try {
    const { key } = req.body;

    if (!key) {
      return res.status(400).json({ error: "Missing S3 key" });
    }

    await deleteFileFromS3(key);

    res.json({ success: true, message: "File deleted successfully" });
  } catch (error) {
    console.error("S3 Delete error:", error);
    res.status(500).json({ error: "Failed to delete file from S3" });
  }
});


export default router;
