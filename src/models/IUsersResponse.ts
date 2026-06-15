import type { UserModel } from "./UserModel";

export interface IUsersResponse {
    users: UserModel[];
    total: number;
    skip: number;
    limit: number;
}