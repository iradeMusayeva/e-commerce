import type { Product } from "../../types"
const ProductCard = ({ item }: { item: Product }) => {

    return (
        <div
            key={item.id}
            style={{
                padding: "1rem",
                textAlign: "center",
                transition: "all 0.3s ease",
                cursor: "pointer",

            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >


            <img
                src={item.imgUrl}
                alt={item.productName}
                style={{
                    width: "320px",
                    height: "300px",
                }}
            />

            <h3
                style={{
                    fontSize: "1rem",
                    fontWeight: 600,
                    color: "#222",
                }}
            >
                {item.productName}
            </h3>

            <div className="flex justify-center gap-3">

                <span className="mb-3"
                    style={{
                        fontSize: "1.1rem",
                        fontWeight: 700,
                        color: "#0a5d5d",
                    }}
                >
                    ${item.price}
                </span>
                <span className="py-2 px-4 bg-gray-800 w-12 text-white text-xl rounded-md">+</span>
            </div>


        </div>
    )
}

export default ProductCard