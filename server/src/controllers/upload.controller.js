import crypto from 'crypto';

/**
 * POST /api/upload — superuser only
 * Accepts { image: "<base64 data URI>", folder?: "healthify-haat" }
 * Uploads to Cloudinary when CLOUDINARY_* env vars are configured;
 * otherwise returns the compressed data URI so uploads still work immediately.
 */
export const uploadImage = async (req, res) => {
  try {
    const { image, folder = 'healthify-haat' } = req.body;
    if (!image || typeof image !== 'string') {
      return res.status(400).json({ success: false, message: 'Image data is required.' });
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (cloudName && apiKey && apiSecret) {
      const timestamp = Math.floor(Date.now() / 1000);
      const paramsToSign = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
      const signature = crypto.createHash('sha1').update(paramsToSign).digest('hex');

      const formBody = new URLSearchParams();
      formBody.append('file', image);
      formBody.append('api_key', apiKey);
      formBody.append('timestamp', String(timestamp));
      formBody.append('folder', folder);
      formBody.append('signature', signature);

      const cloudRes = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST',
        body: formBody
      });
      const cloudData = await cloudRes.json();

      if (!cloudRes.ok || !cloudData.secure_url) {
        return res.status(502).json({
          success: false,
          message: cloudData?.error?.message || 'Cloudinary upload failed.'
        });
      }

      return res.json({
        success: true,
        url: cloudData.secure_url,
        provider: 'cloudinary'
      });
    }

    // Fallback: return compressed image directly when Cloudinary keys aren't set yet
    return res.json({
      success: true,
      url: image,
      provider: 'inline'
    });
  } catch (err) {
    console.error('[uploadImage]', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};
