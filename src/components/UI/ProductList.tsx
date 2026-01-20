import type { Product } from "../../types";
import ProductCard from "./ProductCard";

interface ProductListProps {
    data: Product[];
}

const ProductList = ({ data }: ProductListProps) => {
    return (
        <main>
            <section
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "20px",
                    padding: "2rem,20px",
                }}
            >
                {data.map((item, index) => (
                    <ProductCard item={item} key={index} />

                ))}
            </section>

        </main>
    );
};

export default ProductList;
