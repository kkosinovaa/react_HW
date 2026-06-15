import type { PostModel } from "./PostModel";

export interface PostResponse {
    posts: PostModel[];
    total: number;
    skip: number;
    limit: number;
}