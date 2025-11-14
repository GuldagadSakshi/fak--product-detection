import { Package, Calendar, Building2, Hash } from 'lucide-react';

export default function ProductCard({ product, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <Package className="h-8 w-8 text-blue-600" />
          <h3 className="ml-3 text-lg font-semibold text-gray-900">{product.name}</h3>
        </div>
        {product.blockchainHash && (
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
            Blockchain Verified
          </span>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center text-sm text-gray-600">
          <Building2 className="h-4 w-4 mr-2" />
          <span>{product.company}</span>
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <Hash className="h-4 w-4 mr-2" />
          <span>Batch: {product.batchNumber}</span>
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="h-4 w-4 mr-2" />
          <span>Mfg: {new Date(product.manufactureDate).toLocaleDateString()}</span>
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="h-4 w-4 mr-2" />
          <span>Exp: {new Date(product.expiryDate).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 font-mono truncate">
          ID: {product.productId}
        </p>
        <p className="text-xs text-gray-500 font-mono truncate mt-1">
          Barcode: {product.barcode}
        </p>
      </div>
    </div>
  );
}
