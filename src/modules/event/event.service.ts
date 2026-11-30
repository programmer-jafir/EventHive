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
    const { rows } = await pool.query(
        `SELECT
            e.id,
            e.title,
            e.description,
            e.category,
            e.date,
            e.location,
            e.total_seats,
            e.available_seats,
            e.price,
            e.organizer_id,
            u.id AS organizer_user_id,
            u.name AS organizer_name,
            u.email AS organizer_email,
            e.created_at,
            e.updated_at
        FROM events e
        JOIN users u ON e.organizer_id = u.id`
    );

    return rows.map((event) => ({
        id: event.id,
        title: event.title,
        description: event.description,
        category: event.category,
        date: event.date,
        location: event.location,
        total_seats: event.total_seats,
        available_seats: event.available_seats,
        price: event.price,
        organizer_id: event.organizer_id,
        organizer: {
            id: event.organizer_user_id,
            name: event.organizer_name,
            email: event.organizer_email,
        },
        created_at: event.created_at,
        updated_at: event.updated_at,
    }));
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