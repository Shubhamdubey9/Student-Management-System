import CryptoJS from "crypto-js";
import { publicKey } from "../../server/config/keys";
export const encryptData = async (data, publicKey) => {
  const aesKey = CryptoJS.lib.WordArray.random(32);
  const iv = CryptoJS.lib.WordArray.random(16);

  const encryptedData = CryptoJS.AES.encrypt(JSON.stringify(data), aesKey, {
    iv,
  }).toString();

  return {
    encryptedData,
    iv: CryptoJS.enc.Base64.stringify(iv),
    encryptedKey: btoa(aesKey.toString()),
  };
};
