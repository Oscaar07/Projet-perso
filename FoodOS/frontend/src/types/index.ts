export interface Food {
    id: string,
    name: string,
    expirationDate: string,
    quantity: number,
    category: string,
    createdAt: string,
    updatedAt: string,
}

export interface AuthResponse {
    accessToken : string;
}