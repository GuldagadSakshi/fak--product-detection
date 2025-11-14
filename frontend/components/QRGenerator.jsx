import { Download } from 'lucide-react';
import QRCodeSVG from 'qrcode.react';

export default function QRGenerator({ value, size = 256 }) {
  const downloadQR = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.download = 'product-qr.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  return (
    <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-lg shadow-md">
      <div className="p-4 bg-white rounded-lg border-2 border-gray-200">
        <QRCodeSVG value={value} size={size} level="H" includeMargin={true} />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-gray-700 mb-1">Product ID</p>
        <p className="text-xs text-gray-500 font-mono bg-gray-100 px-3 py-1 rounded">
          {value}
        </p>
      </div>
      <button
        onClick={downloadQR}
        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        <Download className="h-4 w-4 mr-2" />
        Download QR Code
      </button>
    </div>
  );
}
