// routes/authRoutes.js
import express from "express";
import  {authCheck, register, login}  from "../controllers/authController.js";
// import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/authCheck", authCheck);
// router.get("/me", protect, getMe);

export default router;
