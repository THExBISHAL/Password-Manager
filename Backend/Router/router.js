import express from "express";
import {
  deletePassword,
  editPassword,
  getPassword,
  savePassword,
} from "../Controller/controller.js";

const router = express.Router();

router.post("/newpass", savePassword);
router.get("/passwords", getPassword);
router.put("/passwords/edit/:id", editPassword);
router.delete("/passwords/delete/:id", deletePassword);

export default router;
