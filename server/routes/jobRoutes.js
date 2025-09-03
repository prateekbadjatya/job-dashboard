// routes/authRoutes.js
import express from "express";
import { getAllJobs, getJobById, createJob, insertManyJobs } from '../controllers/jobController.js';
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get('/', getAllJobs);
router.get('/:id', getJobById);
router.post('/', createJob);
router.post('/insertManyJobs', insertManyJobs); // NEW ROUTE
export default router;
