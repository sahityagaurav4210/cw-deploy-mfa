import { Router } from "express";
import {
  healthCheckController,
  pingController,
} from "../controllers/home.controller";

const homeRoutes = Router();

homeRoutes.get("/ping", pingController);
homeRoutes.get("/health", healthCheckController);

export default homeRoutes;
