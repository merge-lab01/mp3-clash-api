import { Request, Response, NextFunction } from "express";

declare global {
  namespace Express {
    interface Request {
      requestId: string;
    }
  }
}

export const resquestId = (req: Request, res: Response, next: NextFunction) => {
  req.requestId = req.headers["x-request-id"] as string;
  res.setHeader("X-Request-ID", req.requestId);
  next();
};
