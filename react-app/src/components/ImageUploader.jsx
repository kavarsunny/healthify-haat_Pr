import React, { useRef, useState } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './ImageUploader.css';

const compressImageToDataUrl = (file, maxDim = 1200, quality = 0.82) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
};

const ImageUploader = ({ label, value, onChange, folder = 'healthify-haat' }) => {
  const { authFetch } = useAuth();
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr('');
    setUploading(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      const res = await authFetch('/upload', {
        method: 'POST',
        body: JSON.stringify({ image: dataUrl, folder })
      });
      if (res?.success && res.url) {
        onChange(res.url);
      } else {
        setErr(res?.message || 'Upload failed.');
      }
    } catch (error) {
      setErr(error.message || 'Could not process image.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="img-uploader">
      {label && <span className="img-uploader-label">{label}</span>}
      <div className="img-uploader-box">
        {value ? (
          <div className="img-uploader-preview">
            <img src={value} alt={label || 'Uploaded'} />
            <button
              type="button"
              className="img-uploader-remove"
              onClick={() => onChange('')}
              title="Remove photo"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <div className="img-uploader-empty">No photo</div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />

        <button
          type="button"
          className="img-uploader-btn"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          {uploading ? <Loader2 size={15} className="img-spin" /> : <Upload size={15} />}
          <span>{uploading ? 'Uploading...' : (value ? 'Change Photo' : 'Choose from Device')}</span>
        </button>
      </div>
      {err && <span className="img-uploader-err">{err}</span>}
    </div>
  );
};

export default ImageUploader;
