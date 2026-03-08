import {getProducts} from '../data/products';
import ProductCard from '../components/ProductCard';

function Home(){
  const products = getProducts();
  return (
    <div className="page">
      <div className="home-hero">
        <h1>Welocme to Attire</h1>
        <p className="home-subtitle">Your one-stop shop for all your needs!</p>
      </div>
      <div className="container">
        <h2 className="page-title">Our Products</h2>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
            ))}
        </div>
      </div>
    </div>
  );
}
export default Home;