import { Request, Response } from 'express';
import { db } from '../db.js';
import { AuthRequest } from '../middleware/auth.js';

export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await db.getAllCategories();
    return res.json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch categories.' });
  }
};

export const createCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { name, slug, description, icon } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required.' });
    }

    const newCat = await db.createCategory({ name, slug, description, icon });
    return res.status(201).json({
      success: true,
      message: 'Category created successfully.',
      category: newCat,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to create category.' });
  }
};

export const updateCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, slug, description, icon } = req.body;

    const updated = await db.updateCategory(id, { name, slug, description, icon });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    return res.json({
      success: true,
      message: 'Category updated successfully.',
      category: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update category.' });
  }
};

export const deleteCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await db.deleteCategory(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    return res.json({
      success: true,
      message: 'Category deleted successfully.',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to delete category.' });
  }
};
