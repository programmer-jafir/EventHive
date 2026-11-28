import { pool } from "./db";

const createTableQuery = `
CREATE TABLE IF NOT EXISTS users(
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
role VARCHAR(25) CHECK(role IN ('attendee','organizer')) DEFAULT 'attendee',
created_at TIMESTAMP DEFAULT NOW(),
updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS events(
id SERIAL PRIMARY KEY,
title VARCHAR NOT NULL,
description VARCHAR NOT NULL,
category VARCHAR(25) NOT NULL 
CHECK(category IN ('tech','music','workshop')),
date TIMESTAMPTZ NOT NULL,
location VARCHAR NOT NULL,
total_seats INTEGER NOT NULL CHECK (total_seats > 0),
available_seats INTEGER NOT NULL,
CONSTRAINT check_available_seats_range 
        CHECK (available_seats >= 0 AND available_seats <= total_seats),
price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
organizer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
created_at TIMESTAMP DEFAULT NOW(),
updated_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE IF NOT EXISTS bookings(
id SERIAL PRIMARY KEY,
event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
attendee_id INTEGER NOT NULL REFERENCES users(id),
tickets_booked INTEGER NOT NULL CHECK (tickets_booked > 0),
total_price NUMERIC(10, 2) NOT NULL CHECK (total_price >= 0),
status VARCHAR(20) NOT NULL DEFAULT 'confirmed'
    CHECK (status IN ('confirmed', 'cancelled')),
created_at TIMESTAMP DEFAULT NOW(),
updated_at TIMESTAMP DEFAULT NOW()
)
`;

export const initDatabase = async ()=>{
    await pool.query(createTableQuery);
    console.log("Database table created")
}