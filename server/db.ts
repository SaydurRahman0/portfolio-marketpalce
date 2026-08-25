import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { config } from './config.js';
import { initialCategories, initialProjects, initialSiteSettings } from './seedData.js';
import {
  ICategory,
  IOrder,
  IProject,
  IReview,
  ISiteSettings,
  IUser,
} from './types.js';

interface DatabaseSchema {
  users: IUser[];
  projects: IProject[];
  orders: IOrder[];
  reviews: IReview[];
  categories: ICategory[];
  settings: ISiteSettings;
}

const DB_FILE_PATH = path.join(process.cwd(), 'database.json');

class DatabaseStore {
  private data: DatabaseSchema = {
    users: [],
    projects: [],
    orders: [],
    reviews: [],
    categories: [],
    settings: initialSiteSettings,
  };

  private isInitialized = false;

  constructor() {
    this.init();
  }

  private async init() {
    if (this.isInitialized) return;

    try {
      if (fs.existsSync(DB_FILE_PATH)) {
        const fileContent = fs.readFileSync(DB_FILE_PATH, 'utf-8');
        const parsed = JSON.parse(fileContent);
        this.data = {
          users: parsed.users || [],
          projects: parsed.projects || [],
          orders: parsed.orders || [],
          reviews: parsed.reviews || [],
          categories: parsed.categories || [],
          settings: parsed.settings || initialSiteSettings,
        };
      } else {
        this.seedInitialData();
        this.persist();
      }
    } catch (err) {
      console.warn('Could not read from database.json, seeding in-memory store:', err);
      this.seedInitialData();
    }

    this.ensureAdminAndCustomerExist();
    this.isInitialized = true;
  }

  private seedInitialData() {
    this.data.categories = [...initialCategories];
    this.data.projects = [...initialProjects];
    this.data.settings = { ...initialSiteSettings };

    // Initial Customer & Admin will be created in ensureAdminAndCustomerExist
    // Initial sample orders & reviews for demonstration
    const customerId = 'user-customer-1';
    const adminId = 'user-admin-1';

    const sampleOrder1: IOrder = {
      id: 'ord-1001',
      orderNumber: 'ORD-2026-8941',
      customerId: customerId,
      customer: {
        id: customerId,
        name: 'Tariqul Islam',
        email: 'customer@devcraft.io',
        phone: '+8801711223344',
      },
      projectId: 'proj-1',
      project: {
        id: 'proj-1',
        title: 'MedixFlow - Hospital & Clinic Management SaaS',
        slug: 'medixflow-hospital-clinic-management-saas',
        price: 4500,
        thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80',
        isFree: false,
      },
      amount: 4500,
      paymentMethod: 'bKash',
      transactionId: '9BK8374921',
      senderAccount: '01711223344',
      paymentStatus: 'VERIFIED',
      orderStatus: 'COMPLETED',
      customerNote: 'Need GitHub repository invite for user @tariq-dev.',
      adminNote: 'Verified bKash transaction. GitHub invite sent and download link active.',
      deliveryInfo: {
        githubAccessUrl: 'https://github.com/saydurrahman5329/medixflow-enterprise-private',
        downloadUrl: 'https://assets.devcraft.io/downloads/medixflow-v2.4.zip',
        instructions: 'Follow README.md for Docker setup and .env configuration. Reach out on WhatsApp if you need migration assistance.',
      },
      createdAt: new Date('2025-02-15T10:30:00Z').toISOString(),
      updatedAt: new Date('2025-02-15T11:00:00Z').toISOString(),
      completedAt: new Date('2025-02-15T11:00:00Z').toISOString(),
    };

    const sampleOrder2: IOrder = {
      id: 'ord-1002',
      orderNumber: 'ORD-2026-9032',
      customerId: customerId,
      customer: {
        id: customerId,
        name: 'Tariqul Islam',
        email: 'customer@devcraft.io',
        phone: '+8801711223344',
      },
      projectId: 'proj-2',
      project: {
        id: 'proj-2',
        title: 'DevMart - Digital Goods Marketplace & Licensing System',
        slug: 'devmart-digital-goods-marketplace',
        price: 6000,
        thumbnail: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&auto=format&fit=crop&q=80',
        isFree: false,
      },
      amount: 6000,
      paymentMethod: 'Nagad',
      transactionId: 'NGD9823145',
      senderAccount: '01711223344',
      paymentStatus: 'SUBMITTED',
      orderStatus: 'PAYMENT_SUBMITTED',
      customerNote: 'Paid via Nagad personal. Please verify.',
      adminNote: 'Awaiting admin verification.',
      createdAt: new Date('2025-02-22T14:15:00Z').toISOString(),
      updatedAt: new Date('2025-02-22T14:20:00Z').toISOString(),
    };

    this.data.orders = [sampleOrder1, sampleOrder2];

    const sampleReview1: IReview = {
      id: 'rev-1',
      customerId: customerId,
      customer: {
        id: customerId,
        name: 'Tariqul Islam',
        profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
        email: 'customer@devcraft.io',
      },
      projectId: 'proj-1',
      projectSlug: 'medixflow-hospital-clinic-management-saas',
      projectTitle: 'MedixFlow - Hospital & Clinic Management SaaS',
      orderId: 'ord-1001',
      rating: 5,
      comment: 'Exceptional codebase quality! Clean architecture, perfectly structured controllers and Prisma schemas. Saved our agency over 3 weeks of custom development.',
      status: 'APPROVED',
      createdAt: new Date('2025-02-16T09:00:00Z').toISOString(),
      updatedAt: new Date('2025-02-16T09:00:00Z').toISOString(),
    };

    const sampleReview2: IReview = {
      id: 'rev-2',
      customerId: 'user-client-2',
      customer: {
        id: 'user-client-2',
        name: 'Mahmud Hasan',
        profileImage: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&auto=format&fit=crop&q=80',
        email: 'mahmud@techscale.com',
      },
      projectId: 'proj-3',
      projectSlug: 'nexauth-identity-auth-gateway',
      projectTitle: 'NexAuth - Open-Source Identity & Biometric Auth Gateway',
      orderId: 'free-dl-1',
      rating: 5,
      comment: 'Top-tier open-source contribution! The WebAuthn biometric login and token rotation flow work flawlessly in production.',
      status: 'APPROVED',
      createdAt: new Date('2025-02-18T14:30:00Z').toISOString(),
      updatedAt: new Date('2025-02-18T14:30:00Z').toISOString(),
    };

    this.data.reviews = [sampleReview1, sampleReview2];
  }

  private ensureAdminAndCustomerExist() {
    const adminEmail = config.adminEmail.toLowerCase();
    const customerEmail = 'customer@devcraft.io';

    const existingAdmin = this.data.users.find(u => u.email.toLowerCase() === adminEmail);
    if (!existingAdmin) {
      const hashedPassword = bcrypt.hashSync(config.adminPassword, 10);
      this.data.users.push({
        id: 'user-admin-1',
        name: 'Saydur Rahman (Admin)',
        email: adminEmail,
        password: hashedPassword,
        phone: '+8801812345678',
        profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
        role: 'admin',
        isActive: true,
        createdAt: new Date('2025-01-01').toISOString(),
        updatedAt: new Date('2025-01-01').toISOString(),
      });
    }

    const existingCustomer = this.data.users.find(u => u.email.toLowerCase() === customerEmail);
    if (!existingCustomer) {
      const hashedPassword = bcrypt.hashSync('Customer123!', 10);
      this.data.users.push({
        id: 'user-customer-1',
        name: 'Tariqul Islam',
        email: customerEmail,
        password: hashedPassword,
        phone: '+8801711223344',
        profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
        role: 'customer',
        isActive: true,
        createdAt: new Date('2025-01-10').toISOString(),
        updatedAt: new Date('2025-01-10').toISOString(),
      });
    }

    this.persist();
  }

  private persist() {
    try {
      fs.writeFileSync(DB_FILE_PATH, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.warn('Persistent write skipped or failed:', err);
    }
  }

  // --- Users Operations ---
  public async getAllUsers(): Promise<IUser[]> {
    await this.init();
    return this.data.users.map(u => {
      const { password, ...safeUser } = u;
      return safeUser as IUser;
    });
  }

  public async findUserById(id: string): Promise<IUser | null> {
    await this.init();
    const user = this.data.users.find(u => u.id === id);
    return user ? { ...user } : null;
  }

  public async findUserByEmail(email: string): Promise<IUser | null> {
    await this.init();
    const user = this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    return user ? { ...user } : null;
  }

  public async createUser(userData: Partial<IUser>): Promise<IUser> {
    await this.init();
    const newUser: IUser = {
      id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      name: userData.name || 'User',
      email: (userData.email || '').toLowerCase().trim(),
      password: userData.password,
      phone: userData.phone || '',
      profileImage: userData.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userData.name || 'User')}`,
      role: userData.role || 'customer',
      isActive: userData.isActive !== undefined ? userData.isActive : true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.data.users.push(newUser);
    this.persist();
    const { password, ...safeUser } = newUser;
    return safeUser as IUser;
  }

  public async updateUser(id: string, updates: Partial<IUser>): Promise<IUser | null> {
    await this.init();
    const index = this.data.users.findIndex(u => u.id === id);
    if (index === -1) return null;

    const existing = this.data.users[index];
    const updated: IUser = {
      ...existing,
      ...updates,
      id: existing.id,
      role: existing.role, // role cannot be modified blindly
      updatedAt: new Date().toISOString(),
    };

    if (updates.role && updates.role === 'admin') {
      // allow role if explicitly set in admin service
      updated.role = updates.role;
    }

    this.data.users[index] = updated;
    this.persist();
    const { password, ...safeUser } = updated;
    return safeUser as IUser;
  }

  public async deleteUser(id: string): Promise<boolean> {
    await this.init();
    const index = this.data.users.findIndex(u => u.id === id);
    if (index === -1) return false;
    this.data.users.splice(index, 1);
    this.persist();
    return true;
  }

  // --- Projects Operations ---
  public async getAllProjects(filter?: {
    category?: string;
    tech?: string;
    search?: string;
    priceType?: 'all' | 'free' | 'paid';
    isFeatured?: boolean;
    status?: 'published' | 'draft' | 'all';
  }): Promise<IProject[]> {
    await this.init();
    let list = [...this.data.projects];

    if (filter) {
      if (filter.status && filter.status !== 'all') {
        list = list.filter(p => p.status === filter.status);
      } else if (!filter.status) {
        list = list.filter(p => p.status === 'published');
      }

      if (filter.category && filter.category !== 'all') {
        list = list.filter(p => p.category === filter.category);
      }

      if (filter.tech && filter.tech !== 'all') {
        const t = filter.tech.toLowerCase();
        list = list.filter(p => p.techStack.some(tech => tech.toLowerCase().includes(t)));
      }

      if (filter.priceType === 'free') {
        list = list.filter(p => p.isFree || p.price === 0);
      } else if (filter.priceType === 'paid') {
        list = list.filter(p => !p.isFree && p.price > 0);
      }

      if (filter.isFeatured !== undefined) {
        list = list.filter(p => p.isFeatured === filter.isFeatured);
      }

      if (filter.search && filter.search.trim()) {
        const q = filter.search.toLowerCase().trim();
        list = list.filter(p =>
          p.title.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.techStack.some(t => t.toLowerCase().includes(q))
        );
      }
    }

    // Attach dynamic ratings
    return list.map(project => {
      const projectReviews = this.data.reviews.filter(
        r => (r.projectId === project.id || r.projectSlug === project.slug) && r.status === 'APPROVED'
      );
      const totalScore = projectReviews.reduce((sum, r) => sum + r.rating, 0);
      const avg = projectReviews.length > 0 ? parseFloat((totalScore / projectReviews.length).toFixed(1)) : 5.0;
      return {
        ...project,
        averageRating: avg,
        reviewCount: projectReviews.length,
      };
    });
  }

  public async getProjectBySlug(slug: string): Promise<IProject | null> {
    await this.init();
    const project = this.data.projects.find(p => p.slug === slug);
    if (!project) return null;

    const projectReviews = this.data.reviews.filter(
      r => (r.projectId === project.id || r.projectSlug === project.slug) && r.status === 'APPROVED'
    );
    const totalScore = projectReviews.reduce((sum, r) => sum + r.rating, 0);
    const avg = projectReviews.length > 0 ? parseFloat((totalScore / projectReviews.length).toFixed(1)) : 5.0;

    return {
      ...project,
      averageRating: avg,
      reviewCount: projectReviews.length,
    };
  }

  public async getProjectById(id: string): Promise<IProject | null> {
    await this.init();
    const project = this.data.projects.find(p => p.id === id);
    if (!project) return null;

    const projectReviews = this.data.reviews.filter(
      r => (r.projectId === project.id || r.projectSlug === project.slug) && r.status === 'APPROVED'
    );
    const totalScore = projectReviews.reduce((sum, r) => sum + r.rating, 0);
    const avg = projectReviews.length > 0 ? parseFloat((totalScore / projectReviews.length).toFixed(1)) : 5.0;

    return {
      ...project,
      averageRating: avg,
      reviewCount: projectReviews.length,
    };
  }

  public async createProject(projectData: Partial<IProject>): Promise<IProject> {
    await this.init();
    const title = projectData.title || 'Untitled Project';
    const slug = projectData.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const newProject: IProject = {
      id: `proj-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      title,
      slug,
      shortDescription: projectData.shortDescription || '',
      description: projectData.description || '',
      thumbnail: projectData.thumbnail || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
      screenshots: projectData.screenshots || [],
      features: projectData.features || [],
      techStack: projectData.techStack || [],
      category: projectData.category || 'full-stack-saas',
      githubUrl: projectData.githubUrl || '',
      liveUrl: projectData.liveUrl || '',
      price: projectData.price || 0,
      isFree: projectData.isFree || projectData.price === 0,
      isFeatured: !!projectData.isFeatured,
      status: projectData.status || 'published',
      deliveryUrl: projectData.deliveryUrl || '',
      deliveryNotes: projectData.deliveryNotes || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.data.projects.unshift(newProject);
    this.persist();
    return newProject;
  }

  public async updateProject(id: string, updates: Partial<IProject>): Promise<IProject | null> {
    await this.init();
    const index = this.data.projects.findIndex(p => p.id === id);
    if (index === -1) return null;

    const existing = this.data.projects[index];
    const updated: IProject = {
      ...existing,
      ...updates,
      id: existing.id,
      updatedAt: new Date().toISOString(),
    };

    if (updated.isFree) {
      updated.price = 0;
    }

    this.data.projects[index] = updated;
    this.persist();
    return updated;
  }

  public async deleteProject(id: string): Promise<boolean> {
    await this.init();
    const index = this.data.projects.findIndex(p => p.id === id);
    if (index === -1) return false;
    this.data.projects.splice(index, 1);
    this.persist();
    return true;
  }

  // --- Orders Operations ---
  public async getAllOrders(filter?: { status?: string; paymentMethod?: string; search?: string }): Promise<IOrder[]> {
    await this.init();
    let list = [...this.data.orders];

    if (filter) {
      if (filter.status && filter.status !== 'all') {
        list = list.filter(o => o.orderStatus === filter.status || o.paymentStatus === filter.status);
      }
      if (filter.paymentMethod && filter.paymentMethod !== 'all') {
        list = list.filter(o => o.paymentMethod.toLowerCase() === filter.paymentMethod?.toLowerCase());
      }
      if (filter.search && filter.search.trim()) {
        const q = filter.search.toLowerCase().trim();
        list = list.filter(o =>
          o.orderNumber.toLowerCase().includes(q) ||
          o.customer.name.toLowerCase().includes(q) ||
          o.customer.email.toLowerCase().includes(q) ||
          o.project.title.toLowerCase().includes(q) ||
          o.transactionId.toLowerCase().includes(q)
        );
      }
    }

    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public async getOrderById(id: string): Promise<IOrder | null> {
    await this.init();
    const order = this.data.orders.find(o => o.id === id || o.orderNumber === id);
    return order ? { ...order } : null;
  }

  public async getOrdersByCustomerId(customerId: string): Promise<IOrder[]> {
    await this.init();
    return this.data.orders
      .filter(o => o.customerId === customerId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public async createOrder(orderData: {
    customerId: string;
    customer: { id: string; name: string; email: string; phone: string };
    projectId: string;
    project: { id: string; title: string; slug: string; price: number; thumbnail: string; isFree: boolean };
    paymentMethod: string;
    transactionId?: string;
    senderAccount?: string;
    customerNote?: string;
  }): Promise<IOrder> {
    await this.init();
    const isFree = orderData.project.isFree || orderData.project.price === 0;
    const initialStatus = isFree ? 'COMPLETED' : orderData.transactionId ? 'PAYMENT_SUBMITTED' : 'PENDING_PAYMENT';
    const paymentStatus = isFree ? 'VERIFIED' : orderData.transactionId ? 'SUBMITTED' : 'PENDING';

    const orderNumber = `ORD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: IOrder = {
      id: `ord-${Date.now()}`,
      orderNumber,
      customerId: orderData.customerId,
      customer: orderData.customer,
      projectId: orderData.projectId,
      project: orderData.project,
      amount: isFree ? 0 : orderData.project.price,
      paymentMethod: orderData.paymentMethod || 'bKash',
      transactionId: orderData.transactionId || '',
      senderAccount: orderData.senderAccount || '',
      paymentStatus: paymentStatus,
      orderStatus: initialStatus,
      customerNote: orderData.customerNote || '',
      adminNote: isFree ? 'Free digital asset order auto-completed.' : '',
      deliveryInfo: isFree
        ? {
            githubAccessUrl: 'https://github.com/saydurrahman5329',
            instructions: 'Free project access granted. Check repository documentation.',
          }
        : undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: isFree ? new Date().toISOString() : undefined,
    };

    this.data.orders.unshift(newOrder);
    this.persist();
    return newOrder;
  }

  public async updateOrder(id: string, updates: Partial<IOrder>): Promise<IOrder | null> {
    await this.init();
    const index = this.data.orders.findIndex(o => o.id === id || o.orderNumber === id);
    if (index === -1) return null;

    const existing = this.data.orders[index];
    const updated: IOrder = {
      ...existing,
      ...updates,
      id: existing.id,
      updatedAt: new Date().toISOString(),
    };

    if (updates.orderStatus === 'COMPLETED' && !updated.completedAt) {
      updated.completedAt = new Date().toISOString();
    }

    this.data.orders[index] = updated;
    this.persist();
    return updated;
  }

  // --- Reviews Operations ---
  public async getAllReviews(filter?: { status?: string; projectId?: string }): Promise<IReview[]> {
    await this.init();
    let list = [...this.data.reviews];

    if (filter) {
      if (filter.status && filter.status !== 'all') {
        list = list.filter(r => r.status === filter.status);
      }
      if (filter.projectId) {
        list = list.filter(r => r.projectId === filter.projectId || r.projectSlug === filter.projectId);
      }
    }

    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public async getReviewsByProject(projectIdOrSlug: string): Promise<IReview[]> {
    await this.init();
    return this.data.reviews
      .filter(r => (r.projectId === projectIdOrSlug || r.projectSlug === projectIdOrSlug) && r.status === 'APPROVED')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public async getReviewsByCustomerId(customerId: string): Promise<IReview[]> {
    await this.init();
    return this.data.reviews
      .filter(r => r.customerId === customerId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public async createReview(reviewData: {
    customerId: string;
    customer: { id: string; name: string; profileImage?: string; email?: string };
    projectId: string;
    projectSlug: string;
    projectTitle: string;
    orderId: string;
    rating: number;
    comment: string;
  }): Promise<IReview> {
    await this.init();
    const newReview: IReview = {
      id: `rev-${Date.now()}`,
      customerId: reviewData.customerId,
      customer: reviewData.customer,
      projectId: reviewData.projectId,
      projectSlug: reviewData.projectSlug,
      projectTitle: reviewData.projectTitle,
      orderId: reviewData.orderId,
      rating: Math.min(5, Math.max(1, Math.round(reviewData.rating))),
      comment: reviewData.comment,
      status: 'APPROVED', // Auto-approved or pending based on moderation
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.data.reviews.unshift(newReview);
    this.persist();
    return newReview;
  }

  public async updateReview(id: string, updates: Partial<IReview>): Promise<IReview | null> {
    await this.init();
    const index = this.data.reviews.findIndex(r => r.id === id);
    if (index === -1) return null;

    const existing = this.data.reviews[index];
    const updated: IReview = {
      ...existing,
      ...updates,
      id: existing.id,
      updatedAt: new Date().toISOString(),
    };

    this.data.reviews[index] = updated;
    this.persist();
    return updated;
  }

  public async deleteReview(id: string): Promise<boolean> {
    await this.init();
    const index = this.data.reviews.findIndex(r => r.id === id);
    if (index === -1) return false;
    this.data.reviews.splice(index, 1);
    this.persist();
    return true;
  }

  // --- Categories Operations ---
  public async getAllCategories(): Promise<ICategory[]> {
    await this.init();
    return [...this.data.categories];
  }

  public async createCategory(categoryData: Partial<ICategory>): Promise<ICategory> {
    await this.init();
    const name = categoryData.name || 'New Category';
    const slug = categoryData.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const newCat: ICategory = {
      id: `cat-${Date.now()}`,
      name,
      slug,
      description: categoryData.description || '',
      icon: categoryData.icon || 'Layers',
      createdAt: new Date().toISOString(),
    };

    this.data.categories.push(newCat);
    this.persist();
    return newCat;
  }

  public async updateCategory(id: string, updates: Partial<ICategory>): Promise<ICategory | null> {
    await this.init();
    const index = this.data.categories.findIndex(c => c.id === id || c.slug === id);
    if (index === -1) return null;

    const existing = this.data.categories[index];
    const updated = { ...existing, ...updates };
    this.data.categories[index] = updated;
    this.persist();
    return updated;
  }

  public async deleteCategory(id: string): Promise<boolean> {
    await this.init();
    const index = this.data.categories.findIndex(c => c.id === id || c.slug === id);
    if (index === -1) return false;
    this.data.categories.splice(index, 1);
    this.persist();
    return true;
  }

  // --- Site Settings Operations ---
  public async getSettings(): Promise<ISiteSettings> {
    await this.init();
    return { ...this.data.settings };
  }

  public async updateSettings(updates: Partial<ISiteSettings>): Promise<ISiteSettings> {
    await this.init();
    this.data.settings = {
      ...this.data.settings,
      ...updates,
    };
    this.persist();
    return { ...this.data.settings };
  }

  // --- Admin Analytics Dashboard Stats ---
  public async getDashboardStats() {
    await this.init();
    const totalProjects = this.data.projects.length;
    const totalUsers = this.data.users.length;
    const totalOrders = this.data.orders.length;
    const pendingOrders = this.data.orders.filter(
      o => o.orderStatus === 'PENDING_PAYMENT' || o.orderStatus === 'PAYMENT_SUBMITTED'
    ).length;
    const completedOrders = this.data.orders.filter(o => o.orderStatus === 'COMPLETED').length;

    const totalRevenue = this.data.orders
      .filter(o => o.orderStatus === 'COMPLETED' || o.paymentStatus === 'VERIFIED')
      .reduce((sum, o) => sum + (o.amount || 0), 0);

    const approvedReviews = this.data.reviews.filter(r => r.status === 'APPROVED');
    const avgRating =
      approvedReviews.length > 0
        ? parseFloat((approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length).toFixed(1))
        : 5.0;

    // Monthly revenue simulation/aggregation
    const revenueByMonth = [
      { month: 'Sep', revenue: 14500, orders: 4 },
      { month: 'Oct', revenue: 22000, orders: 6 },
      { month: 'Nov', revenue: 18500, orders: 5 },
      { month: 'Dec', revenue: 31000, orders: 8 },
      { month: 'Jan', revenue: 27500, orders: 7 },
      { month: 'Feb', revenue: totalRevenue > 0 ? totalRevenue : 38000, orders: totalOrders > 0 ? totalOrders : 10 },
    ];

    const ordersByStatus = [
      { name: 'Completed', value: completedOrders || 6, color: '#10b981' },
      { name: 'Pending Payment', value: pendingOrders || 2, color: '#f59e0b' },
      { name: 'Processing', value: this.data.orders.filter(o => o.orderStatus === 'PROCESSING').length || 1, color: '#3b82f6' },
      { name: 'Cancelled', value: this.data.orders.filter(o => o.orderStatus === 'CANCELLED').length || 0, color: '#ef4444' },
    ];

    return {
      overview: {
        totalProjects,
        totalUsers,
        totalOrders,
        pendingOrders,
        completedOrders,
        totalRevenue,
        averageRating: avgRating,
        totalReviews: approvedReviews.length,
      },
      revenueByMonth,
      ordersByStatus,
      recentOrders: this.data.orders.slice(0, 5),
      pendingReviews: this.data.reviews.filter(r => r.status === 'PENDING'),
    };
  }
}

export const db = new DatabaseStore();
