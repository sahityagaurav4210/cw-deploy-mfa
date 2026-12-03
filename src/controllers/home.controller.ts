import { Request, Response } from "express";
import { HttpStatus, HttpStatusCode } from "../app/constants";

export function pingController(request: Request, response: Response) {
  return response.status(HttpStatusCode.OK).send("Pong");
}

export function healthCheckController(request: Request, response: Response) {
  const requestId = request.headers["x-request-id"] || "N/A";

  return response.status(HttpStatusCode.OK).json({
    status: HttpStatus.SUCCESS,
    message: "The server is running and healthy.",
    requestId: requestId,
  });
}
