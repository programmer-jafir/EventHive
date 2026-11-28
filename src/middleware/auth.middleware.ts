import type { RequestHandler } from "express";
import sendResponse from "../utils/sendResponse";
import { jwtHelpers } from "../utils/jwtHelpers";
import { pool } from "../config/db";

const authMiddleware: RequestHandler = async(req,res,next) =>{
    const token = req.headers.authorization;
    if(!token){
        sendResponse(res, {
            statusCode: 401,
            success: false,
            message: "missing/invalid token",
        })
    }

   const decode = jwtHelpers.verifyToken(token as string)

    // console.log(decode)
    const user = await pool.query(
        `
        SELECT * FROM users WHERE email =$1
        `,
        [decode.email]
    );
    console.log(user.rows[0])

    if(user.rows[0].role !== decode.role){
        sendResponse(res, {
            statusCode: 403,
            success: false,
            message: "caller is not an organizer",
        })
    }

    if(user.rows[0]=== 0){
        sendResponse(res, {
            statusCode: 404,
            success: false,
            message: "User not",
        })
    }
    req.user = decode;
    next();
}


export default authMiddleware