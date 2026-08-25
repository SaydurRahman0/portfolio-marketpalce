export type UserRole = 'customer' | 'admin';

export interface IUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  profileImage: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  totalOrdersCount?: number;
  completedOrdersCount?: number;
  totalSpent?: number;
}

export interface IProject {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description?: string;
  longDescription?: string;
  thumbnail: string;
  screenshots: string[];
  features: string[];
  techStack: string[];
  category: string;
  githubUrl: string;
  liveUrl: string;
  price: number;
  isFree: boolean;
  isFeatured: boolean;
  status: 'published' | 'draft';
  deliveryUrl?: string;
  deliveryNotes?: string;
  createdAt: string;
  updatedAt: string;
  averageRating?: number;
  reviewCount?: number;
}

export type OrderStatus =
  | 'PENDING_PAYMENT'
  | 'PAYMENT_SUBMITTED'
  | 'PAYMENT_VERIFIED'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'REFUNDED';

export type PaymentStatus = 'PENDING' | 'SUBMITTED' | 'VERIFIED' | 'REJECTED';

export interface IOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  userId?: string;
  user: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  customer?: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  projectId: string;
  project: {
    id: string;
    title: string;
    slug: string;
    price: number;
    thumbnail: string;
    isFree: boolean;
    category?: string;
    githubUrl?: string;
  };
  amount: number;
  paymentMethod: 'bKash' | 'Nagad' | 'Bank Transfer' | 'Free Download' | string;
  transactionId: string;
  senderAccount: string;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  customerNote: string;
  adminNote: string;
  deliveryInfo?: {
    githubAccessUrl?: string;
    downloadUrl?: string;
    instructions?: string;
  };
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface IReview {
  id: string;
  customerId: string;
  userId?: string;
  user: {
    id: string;
    name: string;
    profileImage?: string;
    email?: string;
  };
  customer?: {
    id: string;
    name: string;
    profileImage?: string;
    email?: string;
  };
  projectId: string;
  projectSlug?: string;
  projectTitle?: string;
  project: {
    id: string;
    title: string;
    slug: string;
    thumbnail?: string;
  };
  orderId: string;
  rating: number;
  comment: string;
  status: 'APPROVED' | 'PENDING' | 'REJECTED';
  createdAt: string;
  updatedAt: string;
}

export interface ICategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  createdAt: string;
}

export interface ISiteSettings {
  developerName: string;
  title: string;
  developerTitle?: string;
  bio: string;
  avatar: string;
  skills: { name: string; category: string; proficiency: number }[];
  experienceYears: number;
  completedProjects: number;
  happyClients: number;
  whatsappNumber: string;
  contactEmail: string;
  github: string;
  linkedin: string;
  twitter: string;
  paymentAccounts: {
    bkash: { type: string; number: string; note?: string };
    nagad: { type: string; number: string; note?: string };
    bank: {
      bankName: string;
      accountName: string;
      accountNumber: string;
      branch?: string;
      routingNumber?: string;
      note?: string;
    };
  };
}

export interface IDashboardStats {
  totalRevenue?: number;
  totalOrders?: number;
  completedOrders?: number;
  pendingPaymentOrders?: number;
  totalProjects?: number;
  totalUsers?: number;
  overview?: {
    totalProjects: number;
    totalUsers: number;
    totalOrders: number;
    pendingOrders: number;
    completedOrders: number;
    totalRevenue: number;
    averageRating: number;
    totalReviews: number;
  };
  revenueByMonth?: { month: string; revenue: number; orders: number }[];
  ordersByStatus?: { name: string; value: number; color: string }[];
  recentOrders?: IOrder[];
  pendingReviews?: IReview[];
}
