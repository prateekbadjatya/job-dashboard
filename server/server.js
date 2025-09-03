// server.js
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import jobRoutes from './routes/jobRoutes.js';
import helmet from "helmet";
import rateLimit from "express-rate-limit";
// error handler
import notFoundMiddleware from "./middlewares/not-found.js"
import {errorHandlerMiddleware} from "./middlewares/error-handler.js"

dotenv.config();
const app = express();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // limit each IP to 100 requests per windowMs
});

//  apply to all requests
app.use(limiter);

// xss-clean
/* Node.js Connect middleware to sanitize user input coming from POST body, GET queries, and url params */
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use(helmet());





app.use("/api/auth", authRoutes);
app.use('/api/jobs', jobRoutes);


app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);


const start = async () => {
  try {
    await connectDB();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  } catch (error) {
    console.log(error);
  }
};

start()
