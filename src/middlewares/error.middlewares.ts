import { NextFunction, Request, Response } from "express";
import { logger } from "../config/logger.config";
import { HttpStatus, HttpStatusCode } from "../app/constants";

export const globalAppErrorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const requestId = req.headers["x-request-id"] || "N/A";
  logger.error(
    `[Request ID: ${requestId}] Error processing request ${req.method} ${req.url}: ${err.message}`,
    { stack: err.stack },
  );

  return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
    status: HttpStatus.ERROR,
    message: err.message || "An unexpected error occurred on the server.",
    requestId,
  });
};
