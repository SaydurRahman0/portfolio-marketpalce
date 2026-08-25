import React, { useState, useEffect, useCallback } from 'react';
import { api, ApiError } from '../lib/api';
import { useToast } from '../context/ToastContext';
import {
  IProject,
  IOrder,
  IUser,
  IReview,
  ICategory,
  ISiteSettings,
  OrderStatus,
  PaymentStatus,
} from '../types';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { StarRating } from '../components/common/StarRating';
import {
  LayoutDashboard,
  FolderGit2,
  Receipt,
  Users,
  Star,
  Settings,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Search,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  DollarSign,
  PackageCheck,
  Clock,
  Sparkles,
  Loader2,
  Save,
  Eye,
  RefreshCw,
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (page: string, param?: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const { success, error: toastError, info } = useToast();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'projects' | 'orders' | 'users' | 'reviews' | 'settings'
  >('overview');

  // Stats & Data
  const [stats, setStats] = useState<any>(null);
  const [projects, setProjects] = useState<IProject[]>([]);
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [users, setUsers] = useState<IUser[]>([]);
  const [reviews, setReviews] = useState<IReview[]>([]);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [siteSettings, setSiteSettings] = useState<ISiteSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Filter & Search states
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Project Modal State (Create / Edit)
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<IProject | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    slug: '',
    shortDescription: '',
    longDescription: '',
    category: 'full-stack-saas',
    price: 0,
    isFree: false,
    thumbnail: '',
    screenshots: '',
    techStack: '',
    features: '',
    liveUrl: '',
    githubUrl: '',
    isFeatured: false,
    status: 'published' as 'published' | 'draft',
  });
  const [isSavingProject, setIsSavingProject] = useState(false);

  // Order Details Modal
  const [selectedOrder, setSelectedOrder] = useState<IOrder | null>(null);
  const [adminNote, setAdminNote] = useState('');
  const [isUpdatingOrder, setIsUpdatingOrder] = useState(false);

  // Confirm delete dialog
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    type: 'project' | 'review';
    id: string;
    title: string;
  }>({
    isOpen: false,
    type: 'project',
    id: '',
    title: '',
  });

  const loadAllData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [statsRes, projRes, ordRes, usrRes, revRes, catRes, setRes] = await Promise.all([
        api.getAdminStats(),
        api.getAllAdminProjects(),
        api.getAllAdminOrders(),
        api.getAllAdminUsers(),
        api.getAllAdminReviews(),
        api.getCategories(),
        api.getSettings(),
      ]);

      if (statsRes.stats) setStats(statsRes.stats);
      if (projRes.projects) setProjects(projRes.projects);
      if (ordRes.orders) setOrders(ordRes.orders);
      if (usrRes.users) setUsers(usrRes.users);
      if (revRes.reviews) setReviews(revRes.reviews);
      if (catRes.categories) setCategories(catRes.categories);
      if (setRes.settings) setSiteSettings(setRes.settings);
    } catch (err: any) {
      console.error('Failed to load admin data:', err);
      toastError('Admin Access Error', err.message || 'Could not retrieve data.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Project Handlers
  const handleOpenAddProject = () => {
    setEditingProject(null);
    setProjectForm({
      title: '',
      slug: '',
      shortDescription: '',
      longDescription: '',
      category: categories[0]?.slug || 'full-stack-saas',
      price: 1500,
      isFree: false,
      thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
      screenshots: '',
      techStack: 'React, Node.js, Express, MongoDB, Tailwind CSS',
      features: 'Authentication system\nResponsive Dashboard\nREST API\nDocumentation included',
      liveUrl: 'https://demo.example.com',
      githubUrl: 'https://github.com/saydurrahman5329',
      isFeatured: false,
      status: 'published',
    });
    setIsProjectModalOpen(true);
  };

  const handleOpenEditProject = (proj: IProject) => {
    setEditingProject(proj);
    setProjectForm({
      title: proj.title,
      slug: proj.slug,
      shortDescription: proj.shortDescription,
      longDescription: proj.longDescription || '',
      category: proj.category,
      price: proj.price,
      isFree: proj.isFree,
      thumbnail: proj.thumbnail,
      screenshots: proj.screenshots?.join('\n') || '',
      techStack: proj.techStack?.join(', ') || '',
      features: proj.features?.join('\n') || '',
      liveUrl: proj.liveUrl || '',
      githubUrl: proj.githubUrl || '',
      isFeatured: proj.isFeatured || false,
      status: proj.status || 'published',
    });
    setIsProjectModalOpen(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProject(true);

    const payload = {
      title: projectForm.title.trim(),
      slug: projectForm.slug.trim() || undefined,
      shortDescription: projectForm.shortDescription.trim(),
      longDescription: projectForm.longDescription.trim(),
      category: projectForm.category,
      price: Number(projectForm.price) || 0,
      isFree: projectForm.isFree || Number(projectForm.price) === 0,
      thumbnail: projectForm.thumbnail.trim(),
      screenshots: projectForm.screenshots
        .split('\n')
        .map(s => s.trim())
        .filter(Boolean),
      techStack: projectForm.techStack
        .split(',')
        .map(t => t.trim())
        .filter(Boolean),
      features: projectForm.features
        .split('\n')
        .map(f => f.trim())
        .filter(Boolean),
      liveUrl: projectForm.liveUrl.trim(),
      githubUrl: projectForm.githubUrl.trim(),
      isFeatured: projectForm.isFeatured,
      status: projectForm.status,
    };

    try {
      if (editingProject) {
        await api.updateProject(editingProject.id, payload);
        success('Project updated successfully!');
      } else {
        await api.createProject(payload);
        success('New project created!');
      }
      setIsProjectModalOpen(false);
      loadAllData();
    } catch (err: any) {
      toastError('Save Failed', err.message || 'Could not save project.');
    } finally {
      setIsSavingProject(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      if (deleteConfirm.type === 'project') {
        await api.deleteProject(deleteConfirm.id);
        success('Project deleted successfully.');
      } else if (deleteConfirm.type === 'review') {
        await api.deleteReview(deleteConfirm.id);
        success('Review deleted.');
      }
      setDeleteConfirm({ isOpen: false, type: 'project', id: '', title: '' });
      loadAllData();
    } catch (err: any) {
      toastError('Delete Failed', err.message || 'Operation failed.');
    }
  };

  // Order Handlers
  const handleUpdateOrderStatus = async (
    orderId: string,
    orderStatus: OrderStatus,
    paymentStatus?: PaymentStatus
  ) => {
    setIsUpdatingOrder(true);
    try {
      await api.updateAdminOrder(orderId, {
        orderStatus,
        paymentStatus,
        adminNote: adminNote.trim() || undefined,
      });
      success(`Order updated to ${orderStatus}`);
      setSelectedOrder(null);
      setAdminNote('');
      loadAllData();
    } catch (err: any) {
      toastError('Update Error', err.message || 'Could not update order status.');
    } finally {
      setIsUpdatingOrder(false);
    }
  };

  // Settings Save Handler
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteSettings) return;
    try {
      await api.updateSettings(siteSettings);
      success('Site settings and payment numbers updated!');
      loadAllData();
    } catch (err: any) {
      toastError('Settings Error', err.message || 'Could not update settings.');
    }
  };

  const filteredOrders = orders.filter(o => {
    if (orderStatusFilter !== 'all' && o.orderStatus !== orderStatusFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchNum = o.orderNumber.toLowerCase().includes(q);
      const matchCust = o.user.name.toLowerCase().includes(q) || o.user.email.toLowerCase().includes(q);
      const matchProj = o.project.title.toLowerCase().includes(q);
      const matchTrx = (o.transactionId || '').toLowerCase().includes(q);
      if (!matchNum && !matchCust && !matchProj && !matchTrx) return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shadow-lg">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">DevCraft Admin Portal</h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                SaaS Control Center
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Manage projects, verify manual bKash/Nagad/Bank payments, and inspect reviews.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadAllData}
            className="p-2.5 bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleOpenAddProject}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Nav Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2 overflow-x-auto scrollbar-none">
        {[
          { id: 'overview', label: 'Overview', icon: LayoutDashboard },
          { id: 'projects', label: `Projects (${projects.length})`, icon: FolderGit2 },
          { id: 'orders', label: `Orders & Payments (${orders.length})`, icon: Receipt },
          { id: 'users', label: `Users (${users.length})`, icon: Users },
          { id: 'reviews', label: `Reviews (${reviews.length})`, icon: Star },
          { id: 'settings', label: 'Settings & Accounts', icon: Settings },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && stats && (
        <div className="space-y-8">
          {/* Key Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 bg-[#0A0A0A] border border-white/10 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-gray-400 text-xs">
                <span>Total Revenue (Verified)</span>
                <DollarSign className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-2xl font-black text-white">
                BDT {(stats.totalRevenue || 0).toLocaleString()}
              </p>
              <p className="text-[11px] text-emerald-400 font-medium">From completed manual orders</p>
            </div>

            <div className="p-5 bg-[#0A0A0A] border border-white/10 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-gray-400 text-xs">
                <span>Pending Verifications</span>
                <Clock className="w-4 h-4 text-amber-400" />
              </div>
              <p className="text-2xl font-black text-amber-400">
                {stats.pendingPaymentOrders || 0}
              </p>
              <p className="text-[11px] text-gray-400">Awaiting TrxID check</p>
            </div>

            <div className="p-5 bg-[#0A0A0A] border border-white/10 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-gray-400 text-xs">
                <span>Total Orders</span>
                <Receipt className="w-4 h-4 text-blue-400" />
              </div>
              <p className="text-2xl font-black text-white">{stats.totalOrders || 0}</p>
              <p className="text-[11px] text-blue-400">{stats.completedOrders || 0} Delivered</p>
            </div>

            <div className="p-5 bg-[#0A0A0A] border border-white/10 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-gray-400 text-xs">
                <span>Registered Users</span>
                <Users className="w-4 h-4 text-sky-400" />
              </div>
              <p className="text-2xl font-black text-white">{stats.totalUsers || 0}</p>
              <p className="text-[11px] text-gray-400">{stats.totalProjects || 0} Projects online</p>
            </div>
          </div>

          {/* Quick Action Queue: Pending Payments */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">
                  Orders Requiring Verification ({orders.filter(o => o.orderStatus === 'PAYMENT_SUBMITTED' || o.orderStatus === 'PENDING_PAYMENT').length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className="text-xs text-blue-400 hover:text-blue-300 font-semibold cursor-pointer"
              >
                View all orders →
              </button>
            </div>

            {orders.filter(o => o.orderStatus === 'PAYMENT_SUBMITTED' || o.orderStatus === 'PENDING_PAYMENT').length > 0 ? (
              <div className="divide-y divide-white/5">
                {orders
                  .filter(o => o.orderStatus === 'PAYMENT_SUBMITTED' || o.orderStatus === 'PENDING_PAYMENT')
                  .slice(0, 5)
                  .map(ord => (
                    <div key={ord.id} className="py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-white">#{ord.orderNumber}</span>
                          <span className="text-gray-200 font-semibold">{ord.project.title}</span>
                          <Badge status={ord.orderStatus} variant="order" />
                        </div>
                        <p className="text-gray-400 mt-0.5">
                          Customer: <strong className="text-gray-300">{ord.user.name}</strong> • Amount: <strong>BDT {ord.amount.toLocaleString()}</strong> • Method: <strong>{ord.paymentMethod}</strong> • TrxID: <span className="font-mono text-emerald-400">{ord.transactionId || 'None'}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-auto">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedOrder(ord);
                            setAdminNote(ord.adminNote || '');
                          }}
                          className="px-3 py-1 bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 rounded-lg font-semibold cursor-pointer"
                        >
                          Review Trx
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateOrderStatus(ord.id, 'COMPLETED', 'VERIFIED')}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold flex items-center gap-1 shadow-sm cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-xs text-gray-500 py-4 text-center">
                All customer orders are verified and up to date.
              </p>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PROJECTS MANAGEMENT */}
      {activeTab === 'projects' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">All Showcase & Marketplace Projects</h3>
            <button
              type="button"
              onClick={handleOpenAddProject}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Project</span>
            </button>
          </div>

          <div className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-gray-300">
                <thead className="bg-[#050505] text-gray-400 border-b border-white/10 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3.5">Project</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Price</th>
                    <th className="p-3.5">Rating</th>
                    <th className="p-3.5">Featured</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {projects.map(proj => (
                    <tr key={proj.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={proj.thumbnail}
                            alt={proj.title}
                            className="w-12 h-9 object-cover rounded-lg bg-white/5"
                          />
                          <div>
                            <p className="font-bold text-white line-clamp-1">{proj.title}</p>
                            <p className="text-[11px] text-gray-500 font-mono">/{proj.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5 capitalize text-gray-400">{proj.category.replace(/-/g, ' ')}</td>
                      <td className="p-3.5 font-bold text-blue-400">
                        {proj.isFree || proj.price === 0 ? 'FREE' : `BDT ${proj.price.toLocaleString()}`}
                      </td>
                      <td className="p-3.5">
                        <StarRating rating={proj.averageRating || 5} reviewCount={proj.reviewCount} showScore size="xs" />
                      </td>
                      <td className="p-3.5">
                        {proj.isFeatured ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                            ★ Featured
                          </span>
                        ) : (
                          <span className="text-gray-500">—</span>
                        )}
                      </td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {proj.status || 'published'}
                        </span>
                      </td>
                      <td className="p-3.5 text-right space-x-1.5">
                        <button
                          type="button"
                          onClick={() => onNavigate('project-detail', proj.slug)}
                          className="p-1.5 bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 rounded-lg cursor-pointer"
                          title="Preview Project"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEditProject(proj)}
                          className="p-1.5 bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white rounded-lg transition-colors cursor-pointer"
                          title="Edit Project"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteConfirm({
                              isOpen: true,
                              type: 'project',
                              id: proj.id,
                              title: proj.title,
                            })
                          }
                          className="p-1.5 bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white rounded-lg transition-colors cursor-pointer"
                          title="Delete Project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ORDERS & PAYMENTS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative flex-1 w-full sm:max-w-xs">
              <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search orders, TrxID, customer..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 w-full sm:w-auto">
              {['all', 'PENDING_PAYMENT', 'PAYMENT_SUBMITTED', 'COMPLETED', 'CANCELLED'].map(st => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setOrderStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition-all ${
                    orderStatusFilter === st
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#0A0A0A] border border-white/10 text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {st === 'all' ? 'All' : st.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-gray-300">
                <thead className="bg-[#050505] text-gray-400 border-b border-white/10 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3.5">Order</th>
                    <th className="p-3.5">Customer</th>
                    <th className="p-3.5">Project</th>
                    <th className="p-3.5">Amount</th>
                    <th className="p-3.5">Method</th>
                    <th className="p-3.5">TrxID / Sender</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredOrders.map(ord => (
                    <tr key={ord.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-3.5 font-mono font-bold text-white">
                        {ord.orderNumber}
                      </td>
                      <td className="p-3.5">
                        <p className="font-semibold text-white">{ord.user.name}</p>
                        <p className="text-[10px] text-gray-400">{ord.user.email}</p>
                      </td>
                      <td className="p-3.5 font-medium text-gray-200 max-w-[160px] truncate">
                        {ord.project.title}
                      </td>
                      <td className="p-3.5 font-bold text-blue-400">
                        {ord.amount === 0 ? 'FREE' : `BDT ${ord.amount.toLocaleString()}`}
                      </td>
                      <td className="p-3.5 text-gray-400">{ord.paymentMethod}</td>
                      <td className="p-3.5">
                        <p className="font-mono text-emerald-400 font-bold">{ord.transactionId || '—'}</p>
                        <p className="text-[10px] text-gray-500">{ord.senderAccount || '—'}</p>
                      </td>
                      <td className="p-3.5">
                        <Badge status={ord.orderStatus} variant="order" />
                      </td>
                      <td className="p-3.5 text-right space-x-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedOrder(ord);
                            setAdminNote(ord.adminNote || '');
                          }}
                          className="px-2.5 py-1 bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: USERS MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-[#050505] text-gray-400 border-b border-white/10 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-3.5">User</th>
                  <th className="p-3.5">Email</th>
                  <th className="p-3.5">Role</th>
                  <th className="p-3.5">Phone</th>
                  <th className="p-3.5">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-3.5">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={u.profileImage || 'https://api.dicebear.com/7.x/avataaars/svg?seed=User'}
                          alt={u.name}
                          className="w-7 h-7 rounded-lg bg-white/5 object-cover"
                        />
                        <span className="font-bold text-white">{u.name}</span>
                      </div>
                    </td>
                    <td className="p-3.5 text-gray-400">{u.email}</td>
                    <td className="p-3.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          u.role === 'admin'
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        }`}
                      >
                        {u.role.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-3.5 text-gray-400">{u.phone || '—'}</td>
                    <td className="p-3.5 text-gray-500">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: REVIEWS MODERATION */}
      {activeTab === 'reviews' && (
        <div className="space-y-4">
          <div className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-gray-300">
                <thead className="bg-[#050505] text-gray-400 border-b border-white/10 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3.5">Customer</th>
                    <th className="p-3.5">Project</th>
                    <th className="p-3.5">Rating</th>
                    <th className="p-3.5">Comment</th>
                    <th className="p-3.5">Date</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {reviews.map(rev => (
                    <tr key={rev.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-3.5 font-bold text-white">{rev.user.name}</td>
                      <td className="p-3.5 font-medium text-gray-300">{rev.project.title}</td>
                      <td className="p-3.5">
                        <StarRating rating={rev.rating} size="xs" />
                      </td>
                      <td className="p-3.5 text-gray-300 italic max-w-sm">"{rev.comment}"</td>
                      <td className="p-3.5 text-gray-500">
                        {new Date(rev.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteConfirm({
                              isOpen: true,
                              type: 'review',
                              id: rev.id,
                              title: `Review by ${rev.user.name}`,
                            })
                          }
                          className="p-1.5 bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white rounded-lg transition-colors cursor-pointer"
                          title="Delete Review"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: SETTINGS & PAYMENT ACCOUNTS */}
      {activeTab === 'settings' && siteSettings && (
        <form onSubmit={handleSaveSettings} className="space-y-6">
          <div className="bg-[#0A0A0A] border border-white/10 rounded-xl p-6 space-y-6">
            <h3 className="text-base font-bold text-white">Developer Bio & Contact Settings</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Developer Name</label>
                <input
                  type="text"
                  value={siteSettings.developerName}
                  onChange={e => setSiteSettings({ ...siteSettings, developerName: e.target.value })}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Professional Title</label>
                <input
                  type="text"
                  value={siteSettings.developerTitle}
                  onChange={e => setSiteSettings({ ...siteSettings, developerTitle: e.target.value })}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">WhatsApp Number</label>
                <input
                  type="text"
                  value={siteSettings.whatsappNumber}
                  onChange={e => setSiteSettings({ ...siteSettings, whatsappNumber: e.target.value })}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Contact Email</label>
                <input
                  type="email"
                  value={siteSettings.contactEmail}
                  onChange={e => setSiteSettings({ ...siteSettings, contactEmail: e.target.value })}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Developer Bio</label>
              <textarea
                rows={3}
                value={siteSettings.bio}
                onChange={e => setSiteSettings({ ...siteSettings, bio: e.target.value })}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>
          </div>

          {/* Manual Payment Numbers */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-xl p-6 space-y-6">
            <h3 className="text-base font-bold text-white">Manual Payment Account Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* bKash */}
              <div className="p-4 bg-[#050505] border border-white/10 rounded-lg space-y-3">
                <h4 className="text-xs font-bold text-gray-200">bKash Account</h4>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">bKash Number</label>
                  <input
                    type="text"
                    value={siteSettings.paymentAccounts.bkash.number}
                    onChange={e =>
                      setSiteSettings({
                        ...siteSettings,
                        paymentAccounts: {
                          ...siteSettings.paymentAccounts,
                          bkash: { ...siteSettings.paymentAccounts.bkash, number: e.target.value },
                        },
                      })
                    }
                    className="w-full p-2 bg-[#0A0A0A] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">Account Type</label>
                  <input
                    type="text"
                    value={siteSettings.paymentAccounts.bkash.type}
                    onChange={e =>
                      setSiteSettings({
                        ...siteSettings,
                        paymentAccounts: {
                          ...siteSettings.paymentAccounts,
                          bkash: { ...siteSettings.paymentAccounts.bkash, type: e.target.value },
                        },
                      })
                    }
                    className="w-full p-2 bg-[#0A0A0A] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Nagad */}
              <div className="p-4 bg-[#050505] border border-white/10 rounded-lg space-y-3">
                <h4 className="text-xs font-bold text-gray-200">Nagad Account</h4>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">Nagad Number</label>
                  <input
                    type="text"
                    value={siteSettings.paymentAccounts.nagad.number}
                    onChange={e =>
                      setSiteSettings({
                        ...siteSettings,
                        paymentAccounts: {
                          ...siteSettings.paymentAccounts,
                          nagad: { ...siteSettings.paymentAccounts.nagad, number: e.target.value },
                        },
                      })
                    }
                    className="w-full p-2 bg-[#0A0A0A] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">Account Type</label>
                  <input
                    type="text"
                    value={siteSettings.paymentAccounts.nagad.type}
                    onChange={e =>
                      setSiteSettings({
                        ...siteSettings,
                        paymentAccounts: {
                          ...siteSettings.paymentAccounts,
                          nagad: { ...siteSettings.paymentAccounts.nagad, type: e.target.value },
                        },
                      })
                    }
                    className="w-full p-2 bg-[#0A0A0A] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Bank Transfer */}
              <div className="p-4 bg-[#050505] border border-white/10 rounded-lg space-y-3 md:col-span-2">
                <h4 className="text-xs font-bold text-gray-200">Bank Transfer Details</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">Bank Name</label>
                    <input
                      type="text"
                      value={siteSettings.paymentAccounts.bank.bankName}
                      onChange={e =>
                        setSiteSettings({
                          ...siteSettings,
                          paymentAccounts: {
                            ...siteSettings.paymentAccounts,
                            bank: { ...siteSettings.paymentAccounts.bank, bankName: e.target.value },
                          },
                        })
                      }
                      className="w-full p-2 bg-[#0A0A0A] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">Account Name</label>
                    <input
                      type="text"
                      value={siteSettings.paymentAccounts.bank.accountName}
                      onChange={e =>
                        setSiteSettings({
                          ...siteSettings,
                          paymentAccounts: {
                            ...siteSettings.paymentAccounts,
                            bank: { ...siteSettings.paymentAccounts.bank, accountName: e.target.value },
                          },
                        })
                      }
                      className="w-full p-2 bg-[#0A0A0A] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">Account Number</label>
                    <input
                      type="text"
                      value={siteSettings.paymentAccounts.bank.accountNumber}
                      onChange={e =>
                        setSiteSettings({
                          ...siteSettings,
                          paymentAccounts: {
                            ...siteSettings.paymentAccounts,
                            bank: { ...siteSettings.paymentAccounts.bank, accountNumber: e.target.value },
                          },
                        })
                      }
                      className="w-full p-2 bg-[#0A0A0A] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-sm flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save All Site Configurations</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* CREATE / EDIT PROJECT MODAL */}
      <Modal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        maxWidth="2xl"
        title={editingProject ? 'Edit Showcase Project' : 'Add New Showcase Project'}
        subtitle="Manage project details, screenshots, commercial pricing, and repository settings"
      >
        <form onSubmit={handleSaveProject} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Project Title</label>
              <input
                type="text"
                required
                placeholder="e.g. CareSync – Hospital Management"
                value={projectForm.title}
                onChange={e => setProjectForm({ ...projectForm, title: e.target.value })}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">URL Slug</label>
              <input
                type="text"
                placeholder="caresync-hospital-management"
                value={projectForm.slug}
                onChange={e => setProjectForm({ ...projectForm, slug: e.target.value })}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Category</label>
              <select
                value={projectForm.category}
                onChange={e => setProjectForm({ ...projectForm, category: e.target.value })}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-gray-200 focus:outline-none focus:border-blue-500"
              >
                {categories.map(c => (
                  <option key={c.id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Price (BDT)</label>
              <input
                type="number"
                min="0"
                value={projectForm.price}
                onChange={e => setProjectForm({ ...projectForm, price: Number(e.target.value) })}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="flex items-center gap-4 pt-5">
              <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={projectForm.isFree}
                  onChange={e => setProjectForm({ ...projectForm, isFree: e.target.checked })}
                  className="rounded bg-[#050505] border-white/10 text-blue-600"
                />
                <span>Free Open-Source</span>
              </label>

              <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={projectForm.isFeatured}
                  onChange={e => setProjectForm({ ...projectForm, isFeatured: e.target.checked })}
                  className="rounded bg-[#050505] border-white/10 text-amber-500"
                />
                <span>Featured</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Short Description</label>
            <input
              type="text"
              required
              placeholder="High-level 1-line elevator pitch..."
              value={projectForm.shortDescription}
              onChange={e => setProjectForm({ ...projectForm, shortDescription: e.target.value })}
              className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">
              Long Description & Architecture Overview
            </label>
            <textarea
              rows={4}
              value={projectForm.longDescription}
              onChange={e => setProjectForm({ ...projectForm, longDescription: e.target.value })}
              className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Thumbnail Image URL</label>
              <input
                type="text"
                required
                value={projectForm.thumbnail}
                onChange={e => setProjectForm({ ...projectForm, thumbnail: e.target.value })}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">
                Tech Stack (comma separated)
              </label>
              <input
                type="text"
                value={projectForm.techStack}
                onChange={e => setProjectForm({ ...projectForm, techStack: e.target.value })}
                placeholder="React, Node.js, Express, MongoDB"
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">
              Gallery Screenshots (One URL per line)
            </label>
            <textarea
              rows={3}
              placeholder="https://images.unsplash.com/...\nhttps://images.unsplash.com/..."
              value={projectForm.screenshots}
              onChange={e => setProjectForm({ ...projectForm, screenshots: e.target.value })}
              className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">
              Features Checklist (One per line)
            </label>
            <textarea
              rows={3}
              placeholder="Full authentication & RBAC\nPatient billing & scheduling\nMedical record storage"
              value={projectForm.features}
              onChange={e => setProjectForm({ ...projectForm, features: e.target.value })}
              className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Live Demo URL</label>
              <input
                type="text"
                value={projectForm.liveUrl}
                onChange={e => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">GitHub Repo URL</label>
              <input
                type="text"
                value={projectForm.githubUrl}
                onChange={e => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsProjectModalOpen(false)}
              className="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 rounded-lg text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSavingProject}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-sm flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSavingProject ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Project'}
            </button>
          </div>
        </form>
      </Modal>

      {/* ORDER DETAILS & VERIFICATION MODAL */}
      {selectedOrder && (
        <Modal
          isOpen={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          maxWidth="lg"
          title={`Order #${selectedOrder.orderNumber}`}
          subtitle={`Customer: ${selectedOrder.user.name} (${selectedOrder.user.email})`}
        >
          <div className="space-y-5 text-xs">
            <div className="p-4 bg-[#050505] border border-white/10 rounded-xl space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Project Ordered:</span>
                <span className="font-bold text-white">{selectedOrder.project.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Order Amount:</span>
                <span className="font-extrabold text-blue-400">
                  BDT {selectedOrder.amount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Payment Method:</span>
                <span className="font-semibold text-gray-200">{selectedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Transaction ID (TrxID):</span>
                <span className="font-mono font-bold text-emerald-400 text-sm">
                  {selectedOrder.transactionId || 'Not submitted yet'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Sender Account:</span>
                <span className="font-mono text-gray-200">{selectedOrder.senderAccount || '—'}</span>
              </div>
              {selectedOrder.customerNote && (
                <div className="pt-2 border-t border-white/10">
                  <span className="text-gray-400 block mb-1">Customer Note:</span>
                  <p className="text-gray-300 italic">{selectedOrder.customerNote}</p>
                </div>
              )}
            </div>

            <div>
              <label className="block font-medium text-gray-300 mb-1">Admin Internal Note</label>
              <input
                type="text"
                placeholder="e.g. Verified on bKash statement. GitHub invite sent."
                value={adminNote}
                onChange={e => setAdminNote(e.target.value)}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Verification Actions */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <p className="font-bold text-gray-200">Change Status & Grant Access:</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  disabled={isUpdatingOrder}
                  onClick={() => handleUpdateOrderStatus(selectedOrder.id, 'COMPLETED', 'VERIFIED')}
                  className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify & Deliver</span>
                </button>

                <button
                  type="button"
                  disabled={isUpdatingOrder}
                  onClick={() => handleUpdateOrderStatus(selectedOrder.id, 'PROCESSING', 'VERIFIED')}
                  className="py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <span>Set Processing</span>
                </button>

                <button
                  type="button"
                  disabled={isUpdatingOrder}
                  onClick={() => handleUpdateOrderStatus(selectedOrder.id, 'CANCELLED', 'REJECTED')}
                  className="py-2.5 px-3 bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Reject Payment</span>
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, type: 'project', id: '', title: '' })}
        onConfirm={handleDeleteConfirm}
        title={`Delete ${deleteConfirm.type === 'project' ? 'Project' : 'Review'}`}
        message={`Are you sure you want to permanently delete "${deleteConfirm.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        variant="danger"
      />
    </div>
  );
};
