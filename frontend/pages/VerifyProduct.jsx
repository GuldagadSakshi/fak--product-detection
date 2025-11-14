import { useState } from 'react';
import { Search, CheckCircle, XCircle, AlertCircle, Shield } from 'lucide-react';
import { verifyProduct, verifyByBarcode } from '../api';
import QRScanner from '../components/QRScanner';

export default function VerifyProduct() {
  const [searchType, setSearchType] = useState('productId');
  const [searchValue, setSearchValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const data = searchType === 'productId' ? await verifyProduct(searchValue) : await verifyByBarcode(searchValue);
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch (err) {
      setError('Failed to verify product');
    } finally {
      setLoading(false);
    }
  };

  const handleScan = (scannedValue) => {
    setSearchValue(scannedValue);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-600 rounded-full">
              <Shield className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Verify Product Authenticity</h1>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="mb-6">
            <div className="flex space-x-4 mb-4">
              <button onClick={() => setSearchType('productId')} className={`flex-1 py-2 px-4 rounded-lg font-medium ${searchType === 'productId' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Product ID</button>
              <button onClick={() => setSearchType('barcode')} className={`flex-1 py-2 px-4 rounded-lg font-medium ${searchType === 'barcode' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Barcode</button>
            </div>
            <QRScanner onScan={handleScan} />
          </div>

          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Enter ID</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input type="text" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg" required />
              </div>
            </div>

            {error && <div className="p-4 bg-red-50 border border-red-200 rounded-lg"><p className="text-sm text-red-600">{error}</p></div>}

            <button type="submit" disabled={loading} className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg">
              {loading ? 'Verifying...' : 'Verify Product'}
            </button>
          </form>
        </div>

        {result && (
          <div className={`bg-white rounded-lg shadow-lg ${result.authentic ? 'border-2 border-green-500' : 'border-2 border-red-500'}`}>
            <div className={`p-6 ${result.authentic ? 'bg-green-50' : 'bg-red-50'}`}>
              <div className="flex items-center justify-center mb-4">
                {result.authentic ? <CheckCircle className="h-16 w-16 text-green-600" /> : <XCircle className="h-16 w-16 text-red-600" />}
              </div>
              <h2 className={`text-2xl font-bold text-center ${result.authentic ? 'text-green-900' : 'text-red-900'}`}>
                {result.authentic ? 'Authentic Product' : 'Product Not Verified'}
              </h2>
              <p className={`text-center ${result.authentic ? 'text-green-700' : 'text-red-700'}`}>{result.message}</p>
            </div>

            {result.product && (
              <div className="p-6 space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-sm text-gray-600">Product Name</p><p className="font-medium">{result.product.name}</p></div>
                  <div><p className="text-sm text-gray-600">Company</p><p className="font-medium">{result.product.company}</p></div>
                  <div><p className="text-sm text-gray-600">Batch Number</p><p className="font-medium">{result.product.batchNumber}</p></div>
                  <div><p className="text-sm text-gray-600">Manufacturer</p><p className="font-medium">{result.product.manufacturer}</p></div>
                  <div><p className="text-sm text-gray-600">Manufacturing Date</p><p className="font-medium">{new Date(result.product.manufactureDate).toLocaleDateString()}</p></div>
                  <div><p className="text-sm text-gray-600">Expiry Date</p><p className="font-medium">{new Date(result.product.expiryDate).toLocaleDateString()}</p></div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
