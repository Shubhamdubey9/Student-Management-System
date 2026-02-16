import axios from "./axiosInstance";

export const getPublicKey = async () => {
  const res = await axios.get("/public-key");
  return res.data.publicKey;
};
