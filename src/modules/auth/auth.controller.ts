import type { RequestHandler } from "express";
import { passwordHelpers } from '../../utils/passwordHelpers';
import { pool } from "../../config/db";
import { authService } from "./auth.service";

const signup: RequestHandler = async (req, res, next) => {
    try {
        const result = await authService.signup(req.body)
        res.send({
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

export const authController = {
    signup,

}