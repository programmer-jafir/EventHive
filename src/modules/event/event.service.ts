import { pool } from "../../config/db";
import type { IEvent } from "./event.interface";

const createEvent=async(payload: IEvent, id: string) =>{
    const {
        title,
        description,
        category,
        date,
        location,
        total_seats,
        price,
    } = payload
        const result = await pool.query(
            `INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
        VALUES ($1, $2, $3, $4, $5, $6, $6, $7,$8) RETURNING *
        `, [title, description, category, date, location, total_seats,price,id],
        );

        return result.rows[0];
}
const getSingleEvent=async(id: string) =>{
    
        const result = await pool.query(
            ` SELECT * FROM events WHERE id=$1
        `,[id],
        );

        return result;
}
const getAllEvent=async() =>{
    
        const result = await pool.query(
            ` SELECT * FROM events
        `,
        );

        return result;
}

export const eventService={
    createEvent,
    getSingleEvent,
    getAllEvent
}