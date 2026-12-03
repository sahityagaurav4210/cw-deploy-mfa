import { NextFunction, Request, Response } from "express";
import ApiClient from "../app/api";
import { HttpStatus, HttpStatusCode } from "../app/constants";
import { logger } from "../config/logger.config";

export function authMiddleware(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const authToken = request.headers["x-api-key"] as string;
  const requestId = request.headers["x-request-id"] as string;
  const reply = new ApiClient();

  if (!authToken) {
    logger.warn(
      `[Request ID: ${requestId}] Unauthorized access attempt detected with missing API key in request headers.`,
    );

    reply.setStatus(HttpStatus.CLIENT_ERR);
    reply.setMessage("Please provide a valid api key");
    reply.setRequestId(requestId);

    return response.status(HttpStatusCode.BAD_REQUEST).json(reply.toJSON());
  }

  const storedApiToken = process.env.AUTH_KEY;

  if (!storedApiToken) {
    logger.warn(
      `[Request ID: ${requestId}] Unauthorized access attempt detected with missing API key in server configuration.`,
    );

    reply.setStatus(HttpStatus.UNAUTHORIZED);
    reply.setMessage("Found corrupted api key, please provide a valid one.");
    reply.setRequestId(requestId);

    return response.status(HttpStatusCode.UNAUTHORIZED).json(reply.toJSON());
  }

  if (authToken !== storedApiToken) {
    logger.warn(
      `[Request ID: ${requestId}] Unauthorized access attempt detected with invalid API key: ${authToken}`,
    );

    reply.setStatus(HttpStatus.UNAUTHORIZED);
    reply.setMessage("Invalid api key, Please provide a valid api key");
    reply.setRequestId(requestId);

    return response.status(HttpStatusCode.UNAUTHORIZED).json(reply.toJSON());
  }

  logger.info(
    `[Request ID: ${requestId}] Authorized access granted with valid API key: ${authToken}`,
  );
  next();
}
