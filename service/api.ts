import type { UserModel } from "../models/UserModel.ts";
import type { UserResponseDummyJson } from "../models/UserResponseDummyJson.ts";
import type { PostModel } from "../models/PostModel";
import type { PostResponseDummyJson } from "../models/PostResponseDummyJson";
import type { CommentModel } from "../models/CommentModel";
import type { CommentResponseDummyJson } from "../models/CommentResponseDummyJson";


const endpointUsers = "https://dummyjson.com/users";

export const loadUsers = async (): Promise<UserModel[]> => {
    const response: UserResponseDummyJson = await fetch(endpointUsers)
        .then(res => res.json());

    return response.users;
};

const endpointPosts = "https://dummyjson.com/posts";

export const loadPosts = async (): Promise<PostModel[]> => {
    const response: PostResponseDummyJson = await fetch(endpointPosts)
        .then(res => res.json());

    return response.posts;
};

const endpointComments = "https://dummyjson.com/comments";

export const loadComments = async (): Promise<CommentModel[]> => {
    const response: CommentResponseDummyJson = await fetch(endpointComments)
        .then(res => res.json());

    return response.comments;
};