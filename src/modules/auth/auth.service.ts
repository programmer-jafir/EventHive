import { pool } from "../../config/db";
import {  jwtHelpers } from "../../utils/jwtHelpers";
import { passwordHelpers } from "../../utils/passwordHelpers";
import type { IUser } from "./auth.interface";

const signup=async(payload: IUser) =>{
    const {name,email,role,password}= payload
        const hashedPassword = await passwordHelpers.hashedPassword(password)

        const result = await pool.query(
            `INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, COALESCE ($4, 'attendee')) RETURNING id, name, email, role, created_at, updated_at
        `, [name,email,hashedPassword,role],
        );

        return result.rows[0];
}

const login = async(email:string, password:string)=>{
    const isUserExist = await pool.query<IUser>("SELECT * FROM users WHERE email =$1", [
        email,
    ])
     const user = isUserExist.rows[0]


     if(!user || !passwordHelpers.compareHash(password, user.password)){
        const error = new Error("Invalid Email or Password");
        throw error;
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