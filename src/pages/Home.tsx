import '../styles/home.scss'
import heroImg from "../assets/images/hero-img.png";
import { Link } from 'react-router-dom';
import Services from '../services/Services';
import ProductList from '../components/UI/ProductList';
import { useEffect, useState } from 'react';
import products from '../assets/data/product';
import type { Product } from "../types";
import Oclock from '../components/UI/Oclock';


const Home = () => {
    const year = new Date().getFullYear();

    const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
    const [bestSalesProducts, setBestSalesProducts] = useState<Product[]>([]);
    useEffect(() => {
        const filteredTrendingProducts = products.filter(
            (item) => item.category === "mobile"
        );
        const filteredBestSalesProducts = products.filter(
            (item) => item.category === "chair"
        );

        setTrendingProducts(filteredTrendingProducts);
        setBestSalesProducts(filteredBestSalesProducts);
    }, []);

    return (
        <main>
            <section className="hero__section">
                <div className="box-left">
                    <h1>Welcome to User</h1>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Id, doloremque nisi ipsam molestias est cumque. {year}</p>
                    <Link to="/shop">
                        <button>Shop  now</button>
                    </Link>
                </div>
                <div className="box-right">
                    <img src={heroImg} alt="" />
                </div>
            </section>
            <Services />
            <section className='trending-product'>
                <h1>Trending product</h1>
                <ProductList data={trendingProducts} />
            </section>
            <section className='best-sales'>
                <h1>Best Sales</h1>
                <ProductList data={bestSalesProducts} />
            </section>
            <section>
                <Oclock />
            </section>
        </main>
    )
}

export default Home
