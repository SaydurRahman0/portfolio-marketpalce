export type UserRole = 'customer' | 'admin';

export interface IUser {
  id: string;
  name: string;
  email: string;
  password?: string;
  phone: string;
  profileImage: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IProject {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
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
  customer: {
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
  customer: {
    id: string;
    name: string;
    profileImage?: string;
    email?: string;
  };
  projectId: string;
  projectSlug: string;
  projectTitle: string;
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
    bkash: { type: string; number: string; note: string };
    nagad: { type: string; number: string; note: string };
    bank: {
      bankName: string;
      accountName: string;
      accountNumber: string;
      branch: string;
      routingNumber: string;
      note: string;
    };
  };
}
