import { NextFunction, Request, Response } from "express";
import { logger } from "../config/logger.config";
import { getRequestId } from "../utils/reqres.utils";

/**
 * Assigns a persistent, sequential request ID to each incoming request.
 */
export async function requestIdMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const id = await getRequestId();
    const requestId = id.toString().padStart(6, "0");

    req.headers["x-request-id"] = requestId;
    res.setHeader("x-request-id", requestId);
    next();
  } catch (error) {
    logger.error("Failed to generate request ID.", { error });
    next(error);
  }
}
