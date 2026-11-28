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
const updateEvent=async(payload: any, id: string, organizerId: string) =>{
    const {title, description, category, date, location, total_seats,price} = payload;
    
        const result = await pool.query(
            ` UPDATE events
SET 
title = COALESCE($1, title),
description = COALESCE($2, description),
category = COALESCE($3, category),
date = COALESCE($4, date),
location = COALESCE($5, location),
total_seats = COALESCE($6, total_seats),
price = COALESCE($7, price),
updated_at = Now()
WHERE id = $8 AND organizer_id = $9 RETURNING *
`,[title?? null, description ?? null, category?? null, date?? null, location?? null, total_seats?? null, price?? null, id, organizerId])
return result
}
export const eventService={
    createEvent,
    getSingleEvent,
    getAllEvent,
    updateEvent
}