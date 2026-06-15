import type { UserModel } from "./UserModel";

export interface UserResponse {
    users: UserModel[];
    total: number;
    skip: number;
    limit: number;
}