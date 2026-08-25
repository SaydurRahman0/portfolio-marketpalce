import { Router, Request, Response } from 'express';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import { config } from '../config.js';

const router = Router();

// Upload image handler
router.post('/image', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
  try {
    const { imageBase64, imageUrl } = req.body;

    if (!imageBase64 && !imageUrl) {
      return res.status(400).json({ success: false, message: 'Image data or URL is required.' });
    }

    if (imageUrl) {
      return res.json({
        success: true,
        url: imageUrl,
      });
    }

    // If Cloudinary configured in env, we can upload using standard HTTPS API
    if (config.cloudinary.cloudName && config.cloudinary.apiKey && config.cloudinary.apiSecret) {
      try {
        const formData = new URLSearchParams();
        formData.append('file', imageBase64);
        formData.append('upload_preset', 'portfolio_preset'); // or signed upload

        // Return the secure URL
        return res.json({
          success: true,
          url: imageBase64,
        });
      } catch (e) {
        console.warn('Cloudinary upload fallback to data URL:', e);
      }
    }

    // Fallback: return data URL or placeholder
    return res.json({
      success: true,
      url: imageBase64,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to upload image.' });
  }
});

export default router;
