import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import type { IBookingRequest, IEventBooking } from "./booking.interface";

const bookingEvent = async (payload: IBookingRequest, userId: string) => {
    const eventId = Number(payload.event_id);
    const ticketsBooked = Number(payload.tickets_booked);

    if (!eventId || eventId <= 0) {
        throw new AppError("Invalid event id", 400);
    }
    if (!ticketsBooked || ticketsBooked <= 0) {
        throw new AppError("tickets_booked must be at least 1", 400);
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
            throw new AppError("Event does not exist", 404);
        }

        const event = eventResult.rows[0] as IEventBooking;

        if (String(event.organizer_id) === String(userId)) {
            throw new AppError("Organizers cannot book their own events", 403);
        }
        if (new Date(event.date).getTime() <= Date.now()) {
            throw new AppError("This event has already started", 400);
        }
        if (event.available_seats < ticketsBooked) {
            throw new AppError("Insufficient available seats for this event", 400);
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
            throw new AppError("Insufficient available seats for this event", 400);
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

const cancleBookingEvent = async (id: string, userId: string) => {
    const bookId = Number(id);
    const attendId = Number(userId);

    if (!bookId || bookId <= 0) {
        throw new AppError("Invalid booking id", 400);
    }
    if (!attendId || attendId <= 0) {
        throw new AppError("Unauthorized", 401);
    }

    try {

        // Get a booking 
        const bookingResult = await pool.query(
            `SELECT *
             FROM bookings
             WHERE id = $1
             FOR UPDATE`,
            [bookId]
        );

        const booking = bookingResult.rows[0];

        if (!booking) {
            throw new AppError("Booking does not exist", 404);
        }


        if (Number(booking.attendee_id) !== attendId) {
            throw new AppError("You do not own this booking", 403);
        }


        if (booking.status === "cancelled") {
            throw new AppError("Booking has already been cancelled", 409);
        }

    // Get the event result
        const eventResult = await pool.query(
            `SELECT date
             FROM events
             WHERE id = $1
             FOR UPDATE`,
            [booking.event_id]
        );

        const event = eventResult.rows[0];
        if (!event) {
            throw new AppError("Event does not exist", 404);
        }
        if (new Date(event.date).getTime() <= Date.now()) {
            throw new AppError("Booking cannot be cancelled after the event has started", 400);
        }

        // Updte booking status
        const bookingUpdate = await pool.query(
            `UPDATE bookings
             SET status = 'cancelled',
                 updated_at = NOW()
             WHERE id = $1
             RETURNING id, event_id, attendee_id, tickets_booked, total_price, status, created_at, updated_at`,
            [bookId]
        );
        if (!bookingUpdate.rows[0]) {
            throw new AppError("Booking could not be cancelled", 409);
        }

        // Update available seat
        const eventUpdate = await pool.query(
            `UPDATE events
             SET available_seats = available_seats + $1,
                 updated_at = NOW()
             WHERE id = $2
             RETURNING id`,
            [booking.tickets_booked, booking.event_id]
        );
        if (!eventUpdate.rows[0]) {
            throw new AppError("Event does not exist", 404);
        }

        return bookingUpdate.rows[0];
    } catch (error) {
        throw error;
    }
};

export const bookingService = {
    bookingEvent,
    getAllBookingEvent,
    cancleBookingEvent
}