import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProductService from "../service/product.service";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await ProductService.getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error("Error loading product", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <section className="container py-10">Loading...</section>;
  }

  if (!product) {
    return <section className="container py-10">Product not found.</section>;
  }

  const originalPrice = product.discount > 0 ? Math.round(product.price / (1 - product.discount / 100)) : product.price;

  return (
    <section className="container py-10">
      <button onClick={() => navigate(-1)} className="text-sm text-blue-600 mb-4">&larr; Back</button>
      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-8">
        <div className="rounded-xl overflow-hidden shadow-lg">
          <img src={product.pictures?.[0]} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-3">{product.name}</h1>
          <p className="text-[#333] mb-4">{product.description}</p>
          <div className="text-2xl font-bold mb-3">
            ${product.price}
            {product.discount > 0 && (
              <span className="text-sm text-gray-500 line-through ml-3">${originalPrice}</span>
            )}
          </div>
          <div className="flex items-center gap-3 mb-4">
            {product.discount > 0 && <span className="text-xs text-white bg-red-500 px-2 py-1 rounded">-{product.discount}%</span>}
            <span className="text-sm">Type: {product.type}</span>
            <span className="text-sm">Size: {product.size}</span>
          </div>
          <div className="mb-3">
            <span className="font-semibold">Colors:</span>
            <div className="flex gap-2 mt-2">
              {product.colors?.map((color) => (
                <span key={color} className="w-5 h-5 rounded-full border" style={{ backgroundColor: `#${color}` }}></span>
              ))}
            </div>
          </div>
          <button className="mt-6 px-5 py-3 rounded-full bg-black text-white font-semibold">Add to Cart</button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailPage;