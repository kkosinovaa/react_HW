export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
}

export interface Product {
    id: number;
    title: string;
    price: number;
    quantity: number;
    total: number;
}

export interface Cart {
    id: number;
    products: Product[];
    total: number;
}