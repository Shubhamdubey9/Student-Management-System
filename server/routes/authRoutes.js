import express from "express";
import { getToken,getPublicKey } from "../controller/authcontroller.js";

const router = express.Router();

router.post("/token", getToken);
router.get("/public-key", getPublicKey);

export default router;
