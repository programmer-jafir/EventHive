import { pool } from "../../config/db";
import {  jwtHelpers } from "../../utils/jwtHelpers";
import { passwordHelpers } from "../../utils/passwordHelpers";
import { AppError } from "../../utils/AppError";
import type { IUser } from "./auth.interface";

const signup=async(payload: IUser, uemail: string) =>{
    const {name,email,role,password}= payload

        if (!name || !email || !password) {
            throw new AppError("Validation Error", 400);
        }

        if (uemail===payload.email) {
            throw new AppError("email already registered", 409);
        }

        if (role && role !== "attendee" && role !== "organizer") {
            throw new AppError("Validation Error", 400);
        }

        const hashedPassword = await passwordHelpers.hashedPassword(password)

        const result = await pool.query(
            `INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, COALESCE ($4, 'attendee')) RETURNING id, name, email, role, created_at, updated_at
        `, [name,email,hashedPassword,role],
        );

        return result.rows[0];
}

const login = async(email:string, password:string)=>{
    if (!email || !password) {
        throw new AppError("Validation Error", 400);
    }

    const isUserExist = await pool.query<IUser>("SELECT * FROM users WHERE email =$1", [
        email,
    ])
     const user = isUserExist.rows[0]


     if(!user || !(await passwordHelpers.compareHash(password, user.password))){
        throw new AppError("Invalid email or password", 401);
     }

    const { password: _password, ...safeUser } = user;

     const token = jwtHelpers.generateToken({
        id:user.id,
        email: user.email,
        role: user.role
    });

    return { token, user: safeUser }
}

export const authService = {
    signup,
    login
}