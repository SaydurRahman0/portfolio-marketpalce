import { Request, Response } from 'express';
import { db } from '../db.js';
import { AuthRequest } from '../middleware/auth.js';

export const getProjects = async (req: Request, res: Response) => {
  try {
    const { category, tech, search, priceType, isFeatured, status } = req.query;

    const filter: any = {};
    if (category && typeof category === 'string') filter.category = category;
    if (tech && typeof tech === 'string') filter.tech = tech;
    if (search && typeof search === 'string') filter.search = search;
    if (priceType && typeof priceType === 'string') filter.priceType = priceType;
    if (isFeatured !== undefined) filter.isFeatured = isFeatured === 'true';
    if (status && typeof status === 'string') filter.status = status;

    const projects = await db.getAllProjects(filter);
    return res.json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch projects.' });
  }
};

export const getProjectBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    let project = await db.getProjectBySlug(slug);

    if (!project) {
      project = await db.getProjectById(slug);
    }

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    const reviews = await db.getReviewsByProject(project.id);

    return res.json({
      success: true,
      project,
      reviews,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch project details.' });
  }
};

export const createProject = async (req: AuthRequest, res: Response) => {
  try {
    const {
      title,
      slug,
      shortDescription,
      description,
      thumbnail,
      screenshots,
      features,
      techStack,
      category,
      githubUrl,
      liveUrl,
      price,
      isFree,
      isFeatured,
      status,
      deliveryUrl,
      deliveryNotes,
    } = req.body;

    if (!title || !shortDescription) {
      return res.status(400).json({ success: false, message: 'Title and short description are required.' });
    }

    const project = await db.createProject({
      title,
      slug,
      shortDescription,
      description: description || '',
      thumbnail,
      screenshots: Array.isArray(screenshots) ? screenshots : [],
      features: Array.isArray(features) ? features : (typeof features === 'string' ? features.split('\n').filter(Boolean) : []),
      techStack: Array.isArray(techStack) ? techStack : (typeof techStack === 'string' ? techStack.split(',').map(s => s.trim()).filter(Boolean) : []),
      category: category || 'full-stack-saas',
      githubUrl: githubUrl || '',
      liveUrl: liveUrl || '',
      price: isFree ? 0 : Number(price || 0),
      isFree: !!isFree,
      isFeatured: !!isFeatured,
      status: status || 'published',
      deliveryUrl: deliveryUrl || '',
      deliveryNotes: deliveryNotes || '',
    });

    return res.status(201).json({
      success: true,
      message: 'Project created successfully.',
      project,
    });
  } catch (error: any) {
    console.error('Error creating project:', error);
    return res.status(500).json({ success: false, message: 'Failed to create project.' });
  }
};

export const updateProject = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (updates.features && typeof updates.features === 'string') {
      updates.features = updates.features.split('\n').filter(Boolean);
    }
    if (updates.techStack && typeof updates.techStack === 'string') {
      updates.techStack = updates.techStack.split(',').map((s: string) => s.trim()).filter(Boolean);
    }
    if (updates.price !== undefined) {
      updates.price = Number(updates.price);
    }

    const updated = await db.updateProject(id, updates);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    return res.json({
      success: true,
      message: 'Project updated successfully.',
      project: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update project.' });
  }
};

export const deleteProject = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const success = await db.deleteProject(id);
    if (!success) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    return res.json({
      success: true,
      message: 'Project deleted successfully.',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to delete project.' });
  }
};
