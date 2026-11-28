export interface IEvent {
    title: string;
    description: string;
    category: string;
    date: Date;
    location: string;
    total_seats: number;
    // available_seats?: string;
    price: number;
    organizer_id?: number;
    created_at: Date;
    updated_at: Date
}