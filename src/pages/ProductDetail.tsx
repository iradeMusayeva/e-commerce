import { useParams } from 'react-router-dom';
import '../styles/productDetail.scss'
import products from '../assets/data/product';
const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const product = products.find((
        item) => item.id === id)


    if (!product) {
        return <h2>Product not found</h2>;
    }
    return (
        <section className="product-detail">
            <div>
                <img src={product.imgUrl} alt="" />
            </div>
        </section>
    )
}

export default ProductDetail