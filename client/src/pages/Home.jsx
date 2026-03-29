import { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";

const Home = () => {
const [products, setProducts] = useState([]);

useEffect(() => {
const fetchProducts = async () => {
try {
const { data } = await API.get("/products");
setProducts(data);
} catch (error) {
console.error(error);
}
};


fetchProducts();


}, []);

return ( <div> <h1>Products</h1>


  {products.length === 0 ? (
    <p>No products found</p>
  ) : (
    products.map((product) => (
      <ProductCard key={product._id} product={product} />
    ))
  )}
</div>


);
};

export default Home;
