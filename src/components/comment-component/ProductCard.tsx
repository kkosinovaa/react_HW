import type { FC } from "react";
import type { ProductModel } from "../../models/ProductModel.ts";

type Props = {
    product: ProductModel;
};

export const ProductCard: FC<Props> = ({ product }) => {
    return (
        <div className="product-card">
            <h2>{product.title}</h2>

            <p>{product.description}</p>

            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Brand:</strong> {product.brand}</p>

            <p>
                <strong>Price:</strong> ${product.price}
            </p>

            <p>
                <strong>Discount:</strong> {product.discountPercentage}%
            </p>

            <p>
                <strong>Rating:</strong> {product.rating}
            </p>

            <p>
                <strong>Stock:</strong> {product.stock}
            </p>

            <div>
                <strong>Tags:</strong>{" "}
                {product.tags?.map((tag, index) => (
                    <span key={index}>{tag} </span>
                ))}
            </div>

            {product.dimensions && (
                <>
                    <h3>Dimensions</h3>

                    <p>Width: {product.dimensions.width}</p>
                    <p>Height: {product.dimensions.height}</p>
                    <p>Depth: {product.dimensions.depth}</p>
                </>
            )}

            {product.reviews?.length > 0 && (
                <>
                    <h3>Reviews</h3>

                    {product.reviews.map((review, index) => (
                        <div key={index} className="review">
                            <p>
                                <strong>{review.reviewerName}</strong>
                            </p>

                            <p>Rating: {review.rating}/5</p>

                            <p>{review.comment}</p>

                            <p>
                                {new Date(review.date).toLocaleDateString()}
                            </p>
                        </div>
                    ))}
                </>
            )}
        </div>
    );
};