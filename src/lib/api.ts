import {
  ICategory,
  IDashboardStats,
  IOrder,
  IProject,
  IReview,
  ISiteSettings,
  IUser,
} from '../types';

const API_BASE = '/api';

export class ApiError extends Error {
  constructor(public message: string, public status: number = 400) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; data?: T; message?: string; [key: string]: any }> {
  const token = localStorage.getItem('devcraft_auth_token');

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new ApiError(data.message || 'An error occurred. Please try again.', response.status);
  }

  return data;
}

export const api = {
  // Auth
  login: (credentials: { email: string; password: string }) =>
    request<{ token: string; user: IUser }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  register: (userData: { name: string; email: string; password: string; phone?: string }) =>
    request<{ token: string; user: IUser }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  getMe: () => request<{ user: IUser }>('/auth/me'),

  updateProfile: (profileData: {
    name?: string;
    phone?: string;
    profileImage?: string;
    currentPassword?: string;
    newPassword?: string;
  }) => {
    if (profileData.currentPassword && profileData.newPassword) {
      // Also invoke change password if provided
      return request<{ user: IUser }>('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify({
          name: profileData.name,
          phone: profileData.phone,
          profileImage: profileData.profileImage,
        }),
      }).then(async res => {
        await api.changePassword({
          currentPassword: profileData.currentPassword!,
          newPassword: profileData.newPassword!,
        });
        return res;
      });
    }
    return request<{ user: IUser }>('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },

  changePassword: (passwords: { currentPassword: string; newPassword: string }) =>
    request<{ message: string }>('/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify(passwords),
    }),

  // Projects
  getProjects: (params?: {
    category?: string;
    tech?: string;
    search?: string;
    priceType?: 'all' | 'free' | 'paid';
    isFeatured?: boolean;
    status?: 'published' | 'draft' | 'all';
    limit?: number;
  }) => {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== '') {
          query.append(key, String(val));
        }
      });
    }
    return request<{ count: number; projects: IProject[] }>(`/projects?${query.toString()}`);
  },

  getProjectBySlug: (slug: string) =>
    request<{ project: IProject; reviews: IReview[] }>(`/projects/${slug}`),

  createProject: (projectData: Partial<IProject>) =>
    request<{ project: IProject }>('/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    }),

  updateProject: (id: string, projectData: Partial<IProject>) =>
    request<{ project: IProject }>(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(projectData),
    }),

  deleteProject: (id: string) =>
    request<{ message: string }>(`/projects/${id}`, {
      method: 'DELETE',
    }),

  // Orders & Manual Payments
  createOrder: (orderData: {
    projectId: string;
    paymentMethod?: string;
    transactionId?: string;
    senderAccount?: string;
    customerNote?: string;
  }) =>
    request<{ order: IOrder; alreadyOwned?: boolean }>('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    }),

  getMyOrders: () => request<{ count: number; orders: IOrder[] }>('/orders/my-orders'),

  getOrderById: (id: string) => request<{ order: IOrder }>(`/orders/${id}`),

  submitPayment: (
    id: string,
    paymentData: {
      paymentMethod: string;
      transactionId: string;
      senderAccount: string;
      customerNote?: string;
    }
  ) =>
    request<{ order: IOrder }>(`/orders/${id}/payment`, {
      method: 'POST',
      body: JSON.stringify(paymentData),
    }),

  // Admin Orders
  adminGetOrders: (params?: { status?: string; paymentMethod?: string; search?: string }) => {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v && v !== 'all') query.append(k, v);
      });
    }
    return request<{ count: number; orders: IOrder[] }>(`/orders/admin/all?${query.toString()}`);
  },

  getAllAdminOrders: (params?: { status?: string; paymentMethod?: string; search?: string }) =>
    api.adminGetOrders(params),

  adminUpdateOrderStatus: (
    id: string,
    data: {
      orderStatus?: string;
      paymentStatus?: string;
      adminNote?: string;
      deliveryInfo?: any;
    }
  ) =>
    request<{ order: IOrder }>(`/orders/admin/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  updateAdminOrder: (
    id: string,
    data: {
      orderStatus?: string;
      paymentStatus?: string;
      adminNote?: string;
      deliveryInfo?: any;
    }
  ) => api.adminUpdateOrderStatus(id, data),

  adminVerifyPayment: (id: string, data: { isVerified: boolean; adminNote?: string }) =>
    request<{ order: IOrder }>(`/orders/admin/${id}/verify-payment`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // Reviews
  getProjectReviews: (projectId: string) =>
    request<{ count: number; reviews: IReview[] }>(`/reviews/project/${projectId}`),

  getReviewsForProject: (projectId: string) => api.getProjectReviews(projectId),

  getMyReviews: () => request<{ count: number; reviews: IReview[] }>('/reviews/my-reviews'),

  createReview: (reviewData: {
    projectId: string;
    orderId: string;
    rating: number;
    comment: string;
  }) =>
    request<{ review: IReview }>('/reviews', {
      method: 'POST',
      body: JSON.stringify(reviewData),
    }),

  updateReview: (id: string, updates: { rating?: number; comment?: string }) =>
    request<{ review: IReview }>(`/reviews/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),

  deleteReview: (id: string) =>
    request<{ message: string }>(`/reviews/${id}`, {
      method: 'DELETE',
    }),

  adminGetReviews: (params?: { status?: string; projectId?: string }) => {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v && v !== 'all') query.append(k, v);
      });
    }
    return request<{ count: number; reviews: IReview[] }>(`/reviews/admin/all?${query.toString()}`);
  },

  getAllAdminReviews: (params?: { status?: string; projectId?: string }) =>
    api.adminGetReviews(params),

  adminModerateReview: (id: string, status: 'APPROVED' | 'REJECTED' | 'PENDING') =>
    request<{ review: IReview }>(`/reviews/admin/${id}/moderate`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),

  // Categories
  getCategories: () => request<{ count: number; categories: ICategory[] }>('/categories'),

  createCategory: (data: Partial<ICategory>) =>
    request<{ category: ICategory }>('/categories', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateCategory: (id: string, data: Partial<ICategory>) =>
    request<{ category: ICategory }>(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteCategory: (id: string) =>
    request<{ message: string }>(`/categories/${id}`, {
      method: 'DELETE',
    }),

  // Settings & Contact
  getSettings: () => request<{ settings: ISiteSettings }>('/settings'),

  updateSettings: (data: Partial<ISiteSettings>) =>
    request<{ settings: ISiteSettings }>('/settings', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  submitContact: (data: {
    name: string;
    email: string;
    subject?: string;
    message: string;
    projectInquiry?: string;
  }) =>
    request<{ message: string }>('/settings/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Admin Dashboard & Users
  getDashboardStats: () => request<{ stats: IDashboardStats }>('/admin/dashboard'),
  getAdminStats: () => api.getDashboardStats(),

  getAdminUsers: (search?: string) => {
    const query = search ? `?search=${encodeURIComponent(search)}` : '';
    return request<{ count: number; users: IUser[] }>(`/admin/users${query}`);
  },
  getAllAdminUsers: (search?: string) => api.getAdminUsers(search),

  getAllAdminProjects: () => api.getProjects({ status: 'all' }),

  toggleUserStatus: (id: string, isActive: boolean) =>
    request<{ user: IUser }>(`/admin/users/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ isActive }),
    }),

  deleteUser: (id: string) =>
    request<{ message: string }>(`/admin/users/${id}`, {
      method: 'DELETE',
    }),

  uploadImage: (imageBase64OrUrl: string) =>
    request<{ url: string }>('/upload/image', {
      method: 'POST',
      body: JSON.stringify(
        imageBase64OrUrl.startsWith('http')
          ? { imageUrl: imageBase64OrUrl }
          : { imageBase64: imageBase64OrUrl }
      ),
    }),
};
