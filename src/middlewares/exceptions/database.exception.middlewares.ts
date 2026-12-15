import { NextFunction, Request, Response } from "express";
import ApiClient from "../../app/api";
import { HttpStatus, HttpStatusCode } from "../../app/constants";
import { BaseError } from "sequelize";
import { logger } from "../../config/logger.config";

export const globalDatabaseExceptionHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const requestId = (req.headers["x-request-id"] || "N/A") as string;
  const reply = new ApiClient();

  if (err instanceof BaseError) {
    logger.error(
      `[Request ID: ${requestId}] Database error processing request ${req.method} ${req.url}: ${err.message} \nStack Trace: ${err.stack}`,
    );

    reply.setStatus(HttpStatus.ERROR);
    reply.setMessage("An unexpected database error occurred on the server.");
    reply.setRequestId(requestId);

    return res
      .status(HttpStatusCode.INTERNAL_SERVER_ERROR)
      .json(reply.toJSON());
  }

  next(err);
};
