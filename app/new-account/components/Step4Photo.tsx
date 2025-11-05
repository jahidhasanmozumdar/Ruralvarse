import { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, Upload, User } from 'lucide-react';

export function Step4Photo() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="text-center space-y-8">
      <div>
        <h2 className="text-gray-800 mb-3">Pick Your Profile Picture</h2>
        <p className="text-gray-600">Upload a photo or take one now</p>
      </div>

      <div className="flex flex-col items-center">
        {/* Upload Area */}
        <label htmlFor="photo-upload" className="cursor-pointer">
          <motion.div
            className="relative w-48 h-48 rounded-full border-4 border-dashed border-green-300 bg-green-50 flex flex-col items-center justify-center overflow-hidden hover:border-green-500 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <User className="w-20 h-20 text-green-300 mb-2" />
                <p className="text-sm text-gray-500">Tap to upload</p>
              </>
            )}

            {/* Camera Icon Badge */}
            <div className="absolute bottom-4 right-4 w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
              <Camera className="w-7 h-7 text-white" />
            </div>
          </motion.div>
        </label>

        <input
          id="photo-upload"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Upload Button */}
        <motion.label
          htmlFor="photo-upload"
          className="mt-6 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-xl shadow-md cursor-pointer inline-flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Upload className="w-5 h-5" />
          <span>Choose Photo</span>
        </motion.label>

        {/* Skip Option */}
        <button className="mt-4 text-sm text-gray-500 hover:text-gray-700 underline">
          Skip for now
        </button>
      </div>
    </div>
  );
}
