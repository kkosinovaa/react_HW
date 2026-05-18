import type {CommentsModel} from "../models/CommentsModel.ts";

const endpointComments = import.meta.env.VITE_API_BASE_URL + '/comments';

const loadComments = async (): Promise<CommentsModel[]> => {
    return await fetch(endpointComments)
        .then(response => response.json())
}
export { loadComments };