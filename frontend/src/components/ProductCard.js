import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { FiShoppingCart } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const [loading, setLoading] = React.useState(false);

  const handleAddToCart = async () => {
    setLoading(true);
    try {
      await addItem(product._id, 1);
      toast.success('Added to cart!');
    } catch (error) {
      toast.error('Failed to add to cart');
    } finally {
      setLoading(false);
    }
  };

  const displayPrice = product.discountPrice || product.price;
  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <div className="border-2 border-gradient rounded-xl overflow-hidden hover:shadow-2xl transition transform hover:scale-105 bg-gradient-to-br from-white to-gray-50">
      <Link to={`/product/${product._id}`}>
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100 h-48">
          <img
            src={product.images?.[0] || '/placeholder.png'}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-110 transition duration-300"
          />
          {discount > 0 && (
            <span className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full font-bold shadow-lg">
              -{discount}%
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link
          to={`/product/${product._id}`}
          className="text-lg font-semibold hover:text-green-600 mb-2 block truncate"
        >
          {product.name}
        </Link>

        <p className="text-gray-600 text-sm mb-2 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl font-bold text-green-600">
            ${displayPrice}
          </span>
          {product.discountPrice && (
            <span className="text-sm text-gray-500 line-through">
              ${product.price}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm">
            <span className="text-yellow-500">★</span>
            <span className="ml-1">{product.rating?.toFixed(1) || 0}</span>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={loading || product.stock === 0}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center gap-2 disabled:bg-gray-400"
          >
            <FiShoppingCart size={18} />
            {product.stock === 0 ? 'Out of Stock' : 'Add'}
          </button>
        </div>

        {product.stock <= 5 && product.stock > 0 && (
          <p className="text-xs text-orange-600 mt-2">
            Only {product.stock} left!
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
