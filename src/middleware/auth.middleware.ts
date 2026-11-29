import type { NextFunction,Request,Response} from "express";
import sendResponse from "../utils/sendResponse";
import { jwtHelpers } from "../utils/jwtHelpers";
import { pool } from "../config/db";
import type { Role } from "../types";


const authMiddleware = (...roles:Role[])=>{
    return async(req:Request,res:Response,next: NextFunction) =>{
    
   try {
     console.log(roles)
        const token = req.headers.authorization;
    if(!token){
        return sendResponse(res, {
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

    // if(user.rows[0].role !== decode.role){
    //     sendResponse(res, {
    //         statusCode: 403,
    //         success: false,
    //         message: "caller is not an organizer",
    //     })
    // }

    if(roles.length && !roles.includes(user.rows[0].role)){
          return  sendResponse(res, {
            statusCode: 401,
            success: false,
            message: "Unauthorized access!!",
        })
    }

    if(user.rows[0]=== 0){
        return sendResponse(res, {
            statusCode: 404,
            success: false,
            message: "User not Exist",
        })
    }
    req.user = decode;
    next();
   } catch (error) {
    next(error);
   }
}
}


export default authMiddleware