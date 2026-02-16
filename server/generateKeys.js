import { generateKeyPairSync } from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const configPath = path.join(__dirname, "config");

// create folder if missing
if (!fs.existsSync(configPath)) {
  fs.mkdirSync(configPath);
}

const { publicKey, privateKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: "spki",
    format: "pem",
  },
  privateKeyEncoding: {
    type: "pkcs8",
    format: "pem",
  },
});

fs.writeFileSync(path.join(configPath, "private.pem"), privateKey);
fs.writeFileSync(path.join(configPath, "public.pem"), publicKey);

console.log("Keys generated in config folder");
