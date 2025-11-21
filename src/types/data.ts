// This file contains the type definitions for the data from the database.

export interface Show {
    event_name: string;
    venue_total_capacity: number | null;
    performance_date: string | null;
}

export interface EventSummary {
    event_name: string | null;
    total_gross_value: number | null;
    total_tickets_sold: number | null;
    average_ticket_price: number | null;
}

export interface SalesYesterday {
    event_name: string | null;
    sold_gross_value: number | null;
    sold_tickets: number | null;
    atp: number | null;
}
