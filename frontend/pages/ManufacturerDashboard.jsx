import { useState } from 'react';
import { Package, Plus, CheckCircle } from 'lucide-react';
import { addProduct } from '../api';
import QRGenerator from '../components/QRGenerator';

export default function ManufacturerDashboard() {
  const [formData, setFormData] = useState({name:'', company:'', batchNumber:'', manufactureDate:'', expiryDate:''});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [newProduct, setNewProduct] = useState(null);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      const result = await addProduct(formData);
      if (result.error) {
        setError(result.error);
      } else if (result.product) {
        setSuccess(true);
        setNewProduct(result.product);
        setFormData({name:'', company:'', batchNumber:'', manufactureDate:'', expiryDate:''});
      }
    } catch (err) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Manufacturer Dashboard</h1>
          <p className="text-gray-600 mt-2">Register new products and generate QR codes</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-6">
              <Package className="h-6 w-6 text-blue-600" />
              <h2 className="ml-2 text-xl font-semibold text-gray-900">Add New Product</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="e.g., Premium Organic Honey" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                <input type="text" name="company" value={formData.company} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="e.g., Nature's Best Ltd." required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Batch Number</label>
                <input type="text" name="batchNumber" value={formData.batchNumber} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" placeholder="e.g., BATCH-2024-001" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Manufacturing Date</label>
                <input type="date" name="manufactureDate" value={formData.manufactureDate} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                <input type="date" name="expiryDate" value={formData.expiryDate} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg" required />
              </div>

              {error && <div className="p-4 bg-red-50 border border-red-200 rounded-lg"><p className="text-sm text-red-600">{error}</p></div>}

              {success && <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-start"><CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-2" /><div><p className="text-sm font-medium text-green-800">Product Added Successfully!</p></div></div>}

              <button type="submit" disabled={loading} className="w-full flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg">
                {loading ? 'Adding Product...' : <><Plus className="h-5 w-5 mr-2" />Add Product</>}
              </button>
            </form>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Generated QR Code</h2>
            {newProduct ? <div className="space-y-4"><QRGenerator value={newProduct.productId} /><div className="p-4 bg-gray-50 rounded-lg space-y-2"><h3 className="font-medium text-gray-900">Product Details</h3><div className="text-sm text-gray-600 space-y-1"><p><span className="font-medium">Name:</span> {newProduct.name}</p><p><span className="font-medium">Company:</span> {newProduct.company}</p><p><span className="font-medium">Batch:</span> {newProduct.batchNumber}</p><p><span className="font-medium">Barcode:</span> {newProduct.barcode}</p></div></div></div> : <div className="flex flex-col items-center justify-center py-12 text-center"><Package className="h-16 w-16 text-gray-300 mb-4" /><p className="text-gray-500">Add a product to generate QR code</p></div>}
          </div>
        </div>
      </div>
    </div>
  );
}
