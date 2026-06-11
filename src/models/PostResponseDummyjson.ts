import type {PostModel} from "./PostModel.ts";

export interface PostResponseDummyjson {
    posts: PostModel[];
    total: number;
    skip: number;
    limit: number;
}