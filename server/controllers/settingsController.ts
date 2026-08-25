import { Request, Response } from 'express';
import { db } from '../db.js';
import { AuthRequest } from '../middleware/auth.js';

export const getSettings = async (req: Request, res: Response) => {
  try {
    const settings = await db.getSettings();
    return res.json({
      success: true,
      settings,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch settings.' });
  }
};

export const updateSettings = async (req: AuthRequest, res: Response) => {
  try {
    const updates = req.body;
    const updated = await db.updateSettings(updates);
    return res.json({
      success: true,
      message: 'Site settings updated successfully.',
      settings: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update settings.' });
  }
};

export const submitContact = async (req: Request, res: Response) => {
  try {
    const { name, email, subject, message, projectInquiry } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
    }

    // Process contact message & format WhatsApp link if relevant
    return res.status(200).json({
      success: true,
      message: 'Thank you for reaching out! I have received your message and will respond within 24 hours.',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to send message.' });
  }
};
