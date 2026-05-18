import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/apperror";
import * as userService from "../services/user.service";

export const adminMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const notAuthorizedError = new AppError("Unauthorized", 401);

    const authHeader = req.headers.authorization;
    if (!authHeader) return next(notAuthorizedError);

    const [schema, token] = authHeader.split(" ");

    if (schema !== "Bearer" || !token) return next(notAuthorizedError);

    const user = await userService.validateToken(token);
    if (!user) return next(notAuthorizedError);

    req.user = user;

    if (user.isAdmin === false) return next(notAuthorizedError);

    next();
};
