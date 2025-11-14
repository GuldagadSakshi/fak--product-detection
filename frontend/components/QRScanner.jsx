import { useState, useRef } from 'react';
import { Camera, Upload } from 'lucide-react';

export default function QRScanner({ onScan }) {
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const startCamera = async () => {
    try {
      setError('');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsScanning(true);
      }
    } catch (err) {
      setError('Camera access denied. Please allow camera access or enter product ID manually.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('QR code scanning from image requires advanced QR reader library. Please enter the product ID manually.');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center space-y-4">
        {!isScanning ? (
          <>
            <button
              onClick={startCamera}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Camera className="h-5 w-5 mr-2" />
              Start Camera
            </button>

            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="qr-upload"
              />
              <label
                htmlFor="qr-upload"
                className="flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 cursor-pointer"
              >
                <Upload className="h-5 w-5 mr-2" />
                Upload QR Image
              </label>
            </div>
          </>
        ) : (
          <div className="relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full max-w-md rounded-lg border-4 border-blue-500"
            />
            <button
              onClick={stopCamera}
              className="mt-4 w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Stop Camera
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">{error}</p>
        </div>
      )}

      <div className="text-center text-sm text-gray-600">
        <p>Note: For demo purposes, please enter the Product ID manually below</p>
      </div>
    </div>
  );
}
