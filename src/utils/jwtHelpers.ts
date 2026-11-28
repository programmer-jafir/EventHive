import type { JwtPayload } from "jsonwebtoken";
import jwt from 'jsonwebtoken'
import config from "../config/env";

const generateToken = (payload: JwtPayload)=>{
    return jwt.sign(payload, config.jwt_secret as string, {
        expiresIn: "7d",
    })
}

const verifyToken = (token: string) =>{
    return jwt.verify(token, config.jwt_secret as string) as JwtPayload
};

export const jwtHelpers = { generateToken, verifyToken};