import type {PostModel} from "../models/PostModel.ts";
import type {PostResponseDummyjson} from "../models/PostResponseDummyjson.ts";

const endpointPosts = import.meta.env.VITE_API_BASE_URL + '/post';

const loadPosts = async (): Promise<PostModel[]> => {
    const response:PostResponseDummyjson = await fetch(endpointPosts)
        .then(response => response.json())
    return response.posts;
}
export { loadPosts };