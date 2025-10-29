import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { logger } from "../config/logger.js";

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  logger.error({
    message: error.message,
    stack: error.stack,
    context: "ErrorHandler",
  });

  if (error instanceof AppError) {
    ApiResponse.error(res, error.message, error.statusCode);
    return;
  }

  ApiResponse.error(res, "Internal server error", 500);
};
