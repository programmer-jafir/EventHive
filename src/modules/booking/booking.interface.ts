export interface IBookingRequest {
    event_id: number;
    tickets_booked: number;
}

export interface IBooking{
    id: number,
    event_id: number,
    attendee_id: number,
    tickets_booked: number,
    total_price:string,
    status:string,
    created_at:string,
    updated_at: string, 
}

export interface IEventBooking {
    price: string | number;
    organizer_id: number;
    available_seats: number;
    date: string | Date;
}