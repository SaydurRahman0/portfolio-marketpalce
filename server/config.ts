import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  jwtSecret: process.env.JWT_SECRET || 'devcraft_super_secure_jwt_secret_token_2026',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@devcraft.io',
  adminPassword: process.env.ADMIN_PASSWORD || 'Admin@SecurePassword2026!',
  whatsappNumber: process.env.WHATSAPP_NUMBER || '+8801812345678',
  contactEmail: process.env.CONTACT_EMAIL || 'saydur.dev@example.com',
  mongoUri: process.env.MONGODB_URI || '',
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
  },
};
