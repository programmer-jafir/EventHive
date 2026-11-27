import { pool } from "../../config/db";
import { passwordHelpers } from "../../utils/passwordHelpers";
import type { IUser } from "./auth.interface";

const signup=async(payload: IUser) =>{
    const {name,email,role,password}= payload
        const hashedPassword = await passwordHelpers.hashedPassword(password)

        const result = await pool.query(
            `INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, $4) RETURNING id, name, email, role, created_at, updated_at
        `, [name,email,hashedPassword,role],
        );

        return result.rows[0];
}

export const authService = {
    signup
}