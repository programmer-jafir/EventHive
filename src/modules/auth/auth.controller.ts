import type { RequestHandler } from "express";
import { passwordHelpers } from '../../utils/passwordHelpers';
import { pool } from "../../config/db";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

const signup: RequestHandler = async (req, res, next) => {
    try {
        const result = await authService.signup(req.body)
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "User registered successfully",
            data: result,
        })
    } catch (error) {
        res.send({
            success: false,
            message: error instanceof Error ? error.message : "Something went wrong",
            data: error,
        })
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
        res.send({
            success: false,
            message: error instanceof Error ? error.message : "Something went wrong",
            data: error,
        })
    }
}

export const authController = {
    signup,
    login

}