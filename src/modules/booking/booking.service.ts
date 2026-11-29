import { pool } from "../../config/db";
import type { IBookingRequest, IEventBooking } from "./booking.interface";

const bookingEvent = async (payload: IBookingRequest, userId: string) => {
    const eventId = Number(payload.event_id);
    const ticketsBooked = Number(payload.tickets_booked);

    if (!eventId || eventId <= 0) {
        const error= new Error("Valid event_id required");
        throw error
    }
    if (!ticketsBooked || ticketsBooked <= 0) {
        const error= new Error("input valid number for ticketsBooked");
        throw error
    }


    try {

        const eventResult = await pool.query(
            `SELECT price, organizer_id, available_seats, date
             FROM events
             WHERE id = $1
             FOR UPDATE`,
            [eventId],
        );

        if (eventResult.rows.length === 0) {
            const error= new Error("Event does not exist");
            throw error
        }

        const event = eventResult.rows[0] as IEventBooking;

        if (String(event.organizer_id) === String(userId)) {
            const error= new Error("Organizer cannot book own event");
            throw error
        }
        if (event.available_seats < ticketsBooked) {
           const error= new Error("Insufficient seats for booking");
           throw error
        }

        const updateResult = await pool.query(
            `UPDATE events
             SET available_seats = available_seats - $1,
                 updated_at = NOW()
             WHERE id = $2
               AND available_seats >= $1
             RETURNING available_seats`,
            [ticketsBooked, eventId],
        );

        if (updateResult.rows.length === 0) {
            const error= new Error("Insufficient seats for booking");
            throw error
        }

        const totalPrice = Number(event.price) * ticketsBooked;
        const bookingResult = await pool.query(
            `INSERT INTO bookings
             (event_id, attendee_id, tickets_booked, total_price, status)
             VALUES ($1, $2, $3, $4, 'confirmed')
             RETURNING *`,
            [eventId, userId, ticketsBooked, totalPrice],
        );

       
        return bookingResult.rows[0];
    } catch (error) {
        throw error
    }
}


const getAllBookingEvent = async (userId: string) => {
    try {
 const { rows } = await pool.query(
        `SELECT
            b.id,
            e.id AS event_id,
            e.title,
            e.date,
            e.location,
            b.tickets_booked,
            b.total_price,
            b.status,
            b.created_at
        FROM bookings b
        JOIN events e ON b.event_id = e.id
        WHERE b.attendee_id = $1
        ORDER BY b.created_at DESC`,
        [userId]
    );

    return rows.map((b) => {
        return {
            id: b.id,
            event: {
                id: b.event_id,
                title: b.title,
                date: b.date,
                location: b.location
            },
            tickets_booked: b.tickets_booked,
            total_price: b.total_price,
            status: b.status,
            created_at: b.created_at
        };
    });
       
    } catch (error) {
        throw error
    }
}

export const bookingService = {
    bookingEvent,
    getAllBookingEvent
}