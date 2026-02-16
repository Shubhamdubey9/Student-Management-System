import crypto from "crypto";
import { privateKey } from "../config/keys.js";

export const decryptPayload = (req, res, next) => {
  try {
    const { encryptedKey, encryptedData, iv } = req.body;

    // Decrypt AES key
    const aesKey = crypto.privateDecrypt(
      privateKey,
      Buffer.from(encryptedKey, "base64"),
    );

    // Decrypt data
    const decipher = crypto.createDecipheriv(
      "aes-256-cbc",
      aesKey,
      Buffer.from(iv, "base64"),
    );

    let decrypted = decipher.update(encryptedData, "base64", "utf8");
    decrypted += decipher.final("utf8");

    req.decryptedData = JSON.parse(decrypted);
    next();
  } catch (err) {
    res.status(400).json({ message: "Decryption failed" });
  }
};
