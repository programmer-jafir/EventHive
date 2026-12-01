import type { RequestHandler } from "express";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";
import { AppError } from "../../utils/AppError";

const signup: RequestHandler = async (req, res, next) => {
    try {
        const result = await authService.signup(req.body, req.user?.email as string);
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "User registered successfully",
            data: result,
        })

    } catch (error) {
        if (error instanceof AppError) {
            return sendResponse(res, {
                statusCode: error.statusCode,
                success: false,
                message: error.message,
            });
        }
        return next(error);
    }
}

const login: RequestHandler = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const { user, token } = await authService.login(email, password);

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Login successful",
            data: {
                token,
                user
            },
        })
    } catch (error) {
        if (error instanceof AppError) {
            return sendResponse(res, {
                statusCode: error.statusCode,
                success: false,
                message: error.message,
            });
        }
        return next(error);
    }
}

export const authController = {
    signup,
    login

}