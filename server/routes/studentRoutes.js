import express from "express";
import { createStudent,getStudents,updateStudent,deleteStudent } from "../controller/studentController.js";

import { verifyToken } from "../middleware/authmiddleware.js";
import { decryptPayload } from "../middleware/decryptMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, getStudents);
router.post("/", verifyToken,  createStudent);
router.put("/:id", verifyToken, decryptPayload, updateStudent);
router.delete("/:id", verifyToken, deleteStudent);

export default router;
