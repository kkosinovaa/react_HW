import type { CommentModel } from "./CommentModel";

export interface CommentResponseDummyJson {
    comments: CommentModel[];
    total: number;
    skip: number;
    limit: number;
}