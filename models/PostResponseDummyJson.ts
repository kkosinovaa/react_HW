import {PostModel} from "./PostModel";


export interface PostResponseDummyJson {
    posts: PostModel[];
    total: number;
    skip: number;
    limit: number;
}