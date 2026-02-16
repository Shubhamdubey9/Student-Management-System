import jwt from "jsonwebtoken";
import { publicKey } from "../config/keys.js";

export const getPublicKey = (req, res) => {
  res.send(publicKey.export({ type: "pkcs1", format: "pem" }));
};

export const getToken = (req, res) => {
  const { client_id, client_secret } = req.body;

  if (
    client_id !== process.env.CLIENT_ID ||
    client_secret !== process.env.CLIENT_SECRET
  ) {
    return res.status(401).json({ message: "Invalid client" });
  }

  const token = jwt.sign({ client: client_id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  res.cookie("token", token, { httpOnly: true });
  res.json({ message: "Token issued" });
};
