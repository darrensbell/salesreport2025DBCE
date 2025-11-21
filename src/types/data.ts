// This file contains the type definitions for the data from the database.

export interface Show {
    id: number;
    show_date: string;
    capacity: number;
}

export interface Sale {
    id: number;
    sale_date: string;
    price: number;
    show_id: number;
}
