export interface ProductModel {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    brand: string;
    thumbnail: string;
    tags: string[];

    dimensions: {
        width: number;
        height: number;
        depth: number;
    };

    reviews: {
        rating: number;
        comment: string;
        reviewerName: string;
        reviewerEmail: string;
        date: string;
    }[];
}