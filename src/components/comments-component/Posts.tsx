import type { ProductModel } from "../../models/ProductModel.ts";
import { useState, useEffect } from "react";
import { loadProducts } from "../../service/api.ts";
import { ProductCard } from "../comment-component/ProductCard.tsx";

export const ProductsComponent = () => {
    const [products, setProducts] = useState<ProductModel[]>([]);

    useEffect(() => {
        loadProducts().then(setProducts);
    }, []);

    return (
        <div className="products-block">
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}
        </div>
    );
};