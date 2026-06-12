import type { ProductModel } from "../models/ProductModel";
import type { ProductResponseDummyjson } from "../models/ProductResponseDummyjson";

const endpointProducts =
    import.meta.env.VITE_API_BASE_URL + "/products";

export const loadProducts = async (): Promise<ProductModel[]> => {
    const response: ProductResponseDummyjson =
        await fetch(endpointProducts).then(res => res.json());

    return response.products;
};