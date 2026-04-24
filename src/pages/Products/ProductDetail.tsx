import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Edit, Trash2, ArrowLeft, Package, ShoppingCart } from 'lucide-react';
import productService, { Product } from '../../services/productService';
import orderService from '../../services/orderService';
import { useStore } from '../../store/useStore';
import Button from '../../components/UI/Button';
import Card from '../../components/UI/Card';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import Modal from '../../components/UI/Modal';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, addNotification } = useStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState(false);
  const [orderModal, setOrderModal] = useState(false);
  const [orderQuantity, setOrderQuantity] = useState<string>('1');
  
  const isAdmin = user?.role === 'admin';
  const canEdit = isAdmin || (product?.createdBy && product.createdBy === String(user?.id));

  useEffect(() => {
    if (id) {
      fetchProduct(id);
    }
  }, [id]);

  const fetchProduct = async (productId: string) => {
    try {
      setLoading(true);
      const data = await productService.getById(productId);
      setProduct(data);
    } catch (error) {
      addNotification('error', 'Failed to load product');
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!id) return;

    try {
      await productService.delete(id);
      addNotification('success', 'Product deleted successfully');
      navigate('/products');
    } catch (error) {
      addNotification('error', 'Failed to delete product');
    }
  };

  const handleOrder = async () => {
    if (!product || !user) return;

    const qty = parseInt(orderQuantity) || 0;

    // Validate quantity
    if (qty < 1) {
      addNotification('error', 'Quantity must be at least 1.');
      return;
    }

    // Check if quantity exceeds stock
    if (qty > product.stock) {
      addNotification('error', `Cannot order more than ${product.stock} items. Only ${product.stock} available in stock.`);
      return;
    }

    if (product.stock === 0) {
      addNotification('error', 'This product is out of stock.');
      return;
    }

    try {
      // Update stock
      const updatedProduct = {
        ...product,
        stock: product.stock - qty
      };
      
      await productService.update(product.id, updatedProduct);
      
      // Create order
      await orderService.createOrder({
        userId: String(user.id),
        userEmail: user.email,
        productId: product.id,
        productName: product.name,
        quantity: qty,
        price: product.price,
      });
      
      addNotification('success', `Order placed successfully! Total: $${(product.price * qty).toFixed(2)}`);
      setOrderModal(false);
      setOrderQuantity('1');
      
      // Refresh product to show updated stock
      fetchProduct(product.id);
    } catch (error) {
      addNotification('error', 'Failed to place order');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <Package className="w-16 h-16 mx-auto text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          Product not found
        </h3>
        <Link to="/products">
          <Button variant="primary">Back to Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/products">
          <Button variant="secondary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </Link>
        <div className="flex gap-3">
          {!isAdmin && (
            <>
              {product.stock > 0 ? (
                <Button variant="primary" onClick={() => setOrderModal(true)}>
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Order
                </Button>
              ) : (
                <Button variant="secondary" disabled>
                  <Package className="w-4 h-4 mr-2" />
                  Out of Stock
                </Button>
              )}
            </>
          )}
          {canEdit && (
            <>
              <Link to={`/products/${id}/edit`}>
                <Button variant="primary">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </Link>
              <Button variant="danger" onClick={() => setDeleteModal(true)}>
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg"
          />
        </Card>

        <Card>
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {product.name}
              </h1>
              <span className="inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300 rounded-full text-sm font-medium">
                {product.category}
              </span>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Price</p>
                  <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Stock</p>
                  <p
                    className={`text-2xl font-bold ${
                      product.stock > 20
                        ? 'text-green-600 dark:text-green-400'
                        : product.stock > 0
                        ? 'text-yellow-600 dark:text-yellow-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {product.stock}
                  </p>
                </div>
                {product.rating && (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Rating</p>
                    <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                      {product.rating.toFixed(1)} ⭐
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Description
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Product Information
              </h2>
              <dl className="space-y-2">
                <div className="flex justify-between">
                  <dt className="text-gray-600 dark:text-gray-400">Product ID</dt>
                  <dd className="font-medium text-gray-900 dark:text-white">{product.id}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600 dark:text-gray-400">Category</dt>
                  <dd className="font-medium text-gray-900 dark:text-white">{product.category}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600 dark:text-gray-400">Availability</dt>
                  <dd className="font-medium text-gray-900 dark:text-white">
                    {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Card>
      </div>

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        title="Delete Product"
      >
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Are you sure you want to delete "{product.name}"? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => setDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Modal>

      {/* Order Modal */}
      <Modal
        isOpen={orderModal}
        onClose={() => setOrderModal(false)}
        title="Place Order"
      >
        <div className="space-y-4 mb-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Product</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">{product.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Price per unit</p>
            <p className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">
              ${product.price.toFixed(2)}
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Quantity
            </label>
            <input
              type="number"
              min="1"
              value={orderQuantity}
              onChange={(e) => setOrderQuantity(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
            />
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Available: {product.stock} units
            </p>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
              <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                ${(product.price * (parseInt(orderQuantity) || 1)).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => setOrderModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleOrder}>
            <ShoppingCart className="w-4 h-4 mr-2" />
            Place Order
          </Button>
        </div>
      </Modal>
    </div>
  );
}
