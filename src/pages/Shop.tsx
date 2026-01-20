import { useEffect, useState } from 'react'
import '../styles/shop.scss'
import type { Product } from "../types";
import ProductList from '../components/UI/ProductList';
import products from '../assets/data/product';
const Shop = () => {
    const [productsData, setProductsData] = useState<Product[]>([])
    useEffect(() => {
        setProductsData(products)
    }, [])

    const options = [
        { value: "mobile", label: "Mobile" },
        { value: "chair", label: "Chair" },
        { value: "watch", label: "Watch" },
        { value: "wireless", label: "Wireless" },

    ];


    const handleSearch = (e: any) => {
        const searchTerm = e.target.value;
        console.log(searchTerm);
        const searchedProducts = products.filter((item) =>
            item.productName.toLowerCase().includes(searchTerm.toLowerCase()))
        setProductsData(searchedProducts)
    }

    const handleFilter = (e: any) => {
        const filteredValue = e.target.value;
        if (filteredValue === "") {
            setProductsData(products)
        } else {
            const filteredData = products.filter(
                (item) => item.category === filteredValue);
            setProductsData(filteredData)
        }
    }
    return (

        <main>
            <title>Shop</title>
            <section>
                <div className='search-input' >
                    <input type="text" placeholder='Axtarış edin' onChange={handleSearch} />
                </div>
                <select name="" id="" onChange={handleFilter}>
                    <option value={""}>Filter By category</option>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </section>
            <section >
                <h2>Products</h2>
                {productsData.length !== 0 ? (
                    <ProductList data={productsData} />
                ) : (
                    <h2>loding</h2>
                )}
            </section>
        </main >

    )
}

export default Shop