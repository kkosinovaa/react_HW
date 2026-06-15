import type { UserModel } from "./UserModel.ts";

export interface UserResponseDummyJson {
    users: UserModel[];
    total: number;
    skip: number;
    limit: number;
}