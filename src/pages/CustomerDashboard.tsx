import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../lib/api';
import { IOrder, IReview, ISiteSettings, IUser } from '../types';
import { Badge } from '../components/common/Badge';
import { ReviewFormModal } from '../components/marketplace/ReviewFormModal';
import { EmptyState } from '../components/common/EmptyState';
import { Modal } from '../components/common/Modal';
import {
  LayoutDashboard,
  FolderGit2,
  Receipt,
  User,
  Star,
  ExternalLink,
  Download,
  Github,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Key,
  ShieldCheck,
  Send,
  Loader2,
  Copy,
  Check,
} from 'lucide-react';

interface CustomerDashboardProps {
  initialTab?: string;
  settings?: ISiteSettings | null;
  onNavigate: (page: string, param?: string) => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  initialTab = 'projects',
  settings,
  onNavigate,
}) => {
  const { user, updateUser } = useAuth();
  const { success, error: toastError } = useToast();

  const [activeTab, setActiveTab] = useState<'projects' | 'orders' | 'profile'>(
    (initialTab as any) || 'projects'
  );
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Review modal state
  const [selectedOrderForReview, setSelectedOrderForReview] = useState<IOrder | null>(null);
  const [existingReview, setExistingReview] = useState<IReview | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  // Manual payment submission modal for pending orders
  const [payOrder, setPayOrder] = useState<IOrder | null>(null);
  const [payTrxId, setPayTrxId] = useState('');
  const [paySender, setPaySender] = useState(user?.phone || '');
  const [payMethod, setPayMethod] = useState<'bKash' | 'Nagad' | 'Bank Transfer'>('bKash');
  const [payNote, setPayNote] = useState('');
  const [isSubmittingPay, setIsSubmittingPay] = useState(false);

  // Profile form state
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.getMyOrders();
      if (res.orders) {
        setOrders(res.orders);
      }
    } catch (err) {
      console.error('Failed to load orders:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const completedOrders = orders.filter(o => o.orderStatus === 'COMPLETED');
  const pendingOrders = orders.filter(
    o => o.orderStatus === 'PENDING_PAYMENT' || o.orderStatus === 'PAYMENT_SUBMITTED'
  );

  const handleOpenReview = async (order: IOrder) => {
    setSelectedOrderForReview(order);
    try {
      const res = await api.getReviewsForProject(order.projectId);
      const myRev = res.reviews?.find(r => r.orderId === order.id || r.userId === user?.id);
      setExistingReview(myRev || null);
    } catch {
      setExistingReview(null);
    }
    setIsReviewModalOpen(true);
  };

  const handleReviewSubmitted = (review: IReview) => {
    fetchOrders();
  };

  const handleSubmitPendingPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payOrder) return;
    if (!payTrxId.trim() || !paySender.trim()) {
      toastError('Required Fields', 'Please enter Transaction ID and Sender Number.');
      return;
    }

    setIsSubmittingPay(true);
    try {
      await api.submitPayment(payOrder.id, {
        paymentMethod: payMethod,
        transactionId: payTrxId.trim(),
        senderAccount: paySender.trim(),
        customerNote: payNote.trim(),
      });
      success('Payment details submitted!', 'Admin will verify and grant source code access.');
      setPayOrder(null);
      fetchOrders();
    } catch (err: any) {
      toastError('Submission Error', err.message || 'Failed to submit payment.');
    } finally {
      setIsSubmittingPay(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdatingProfile(true);
    try {
      const res = await api.updateProfile({
        name,
        phone,
        currentPassword: currentPassword || undefined,
        newPassword: newPassword || undefined,
      });
      if (res.user) {
        updateUser(res.user);
        success('Profile updated successfully!');
        setCurrentPassword('');
        setNewPassword('');
      }
    } catch (err: any) {
      toastError('Update Failed', err.message || 'Could not update profile.');
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-xl">
        <div className="flex items-center gap-4">
          <img
            src={user?.profileImage || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Customer'}
            alt={user?.name}
            className="w-14 h-14 rounded-xl bg-white/5 object-cover border border-blue-500/30"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">{user?.name}</h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Customer Account
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">{user?.email}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('projects')}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer self-start sm:self-auto"
        >
          <FolderGit2 className="w-4 h-4" />
          <span>Browse Marketplace</span>
        </button>
      </div>

      {/* Stats Counter Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-[#0A0A0A] border border-white/10 rounded-xl">
          <p className="text-xs text-gray-400">Total Orders</p>
          <p className="text-xl font-extrabold text-white mt-1">{orders.length}</p>
        </div>
        <div className="p-4 bg-[#0A0A0A] border border-white/10 rounded-xl">
          <p className="text-xs text-gray-400">Unlocked Projects</p>
          <p className="text-xl font-extrabold text-emerald-400 mt-1">{completedOrders.length}</p>
        </div>
        <div className="p-4 bg-[#0A0A0A] border border-white/10 rounded-xl">
          <p className="text-xs text-gray-400">Pending Verification</p>
          <p className="text-xl font-extrabold text-amber-400 mt-1">{pendingOrders.length}</p>
        </div>
        <div className="p-4 bg-[#0A0A0A] border border-white/10 rounded-xl">
          <p className="text-xs text-gray-400">Verified Reviews</p>
          <p className="text-xl font-extrabold text-blue-400 mt-1">
            {orders.filter(o => o.orderStatus === 'COMPLETED').length > 0 ? 'Active' : 'None'}
          </p>
        </div>
      </div>

      {/* Dashboard Tabs */}
      <div className="flex border-b border-white/10 gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('projects')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 cursor-pointer flex items-center gap-2 ${
            activeTab === 'projects'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <FolderGit2 className="w-4 h-4" />
          <span>My Projects & Code Access ({completedOrders.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 cursor-pointer flex items-center gap-2 ${
            activeTab === 'orders'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Receipt className="w-4 h-4" />
          <span>Order History ({orders.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('profile')}
          className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 cursor-pointer flex items-center gap-2 ${
            activeTab === 'profile'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Account Settings</span>
        </button>
      </div>

      {/* TAB 1: MY PROJECTS & CODE ACCESS */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          {completedOrders.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {completedOrders.map(order => (
                <div
                  key={order.id}
                  className="bg-[#0A0A0A] border border-white/10 rounded-xl p-5 space-y-4 hover:border-white/20 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <img
                        src={order.project.thumbnail}
                        alt={order.project.title}
                        className="w-20 h-16 object-cover rounded-lg shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">
                          {order.project.category.replace(/-/g, ' ')}
                        </span>
                        <h3 className="text-sm font-bold text-white line-clamp-1">
                          {order.project.title}
                        </h3>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          Order #{order.orderNumber} • Delivered
                        </p>
                      </div>
                    </div>

                    <div className="p-3 bg-[#050505] rounded-lg border border-white/5 space-y-2 text-xs">
                      <div className="flex items-center justify-between text-gray-300">
                        <span className="text-gray-400">License:</span>
                        <span className="font-semibold text-emerald-400">Full Commercial Access</span>
                      </div>
                      {order.project.githubUrl && (
                        <div className="flex items-center justify-between text-gray-300">
                          <span className="text-gray-400">Repository:</span>
                          <a
                            href={order.project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-400 hover:underline flex items-center gap-1 font-mono text-[11px]"
                          >
                            <Github className="w-3 h-3" />
                            <span>View on GitHub</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions: Download / Review */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenReview(order)}
                      className="px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>Leave Review</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {order.project.githubUrl && (
                        <a
                          href={order.project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onNavigate('project-detail', order.project.slug)}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Project Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={FolderGit2}
              title="No unlocked projects yet"
              description="When you purchase a project or claim an open-source template and payment is verified, your source code repository access and downloads will appear here."
              actionLabel="Explore Marketplace"
              onAction={() => onNavigate('projects')}
            />
          )}
        </div>
      )}

      {/* TAB 2: ORDER HISTORY */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.length > 0 ? (
            <div className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-gray-300">
                  <thead className="bg-[#050505] text-gray-400 border-b border-white/10 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="p-3.5">Order</th>
                      <th className="p-3.5">Project</th>
                      <th className="p-3.5">Amount</th>
                      <th className="p-3.5">Method</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">TrxID</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {orders.map(order => (
                      <tr key={order.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-3.5 font-mono font-bold text-white">
                          {order.orderNumber}
                        </td>
                        <td className="p-3.5 font-semibold text-white max-w-[180px] truncate">
                          {order.project.title}
                        </td>
                        <td className="p-3.5 font-bold text-blue-400">
                          {order.amount === 0 ? 'FREE' : `BDT ${order.amount.toLocaleString()}`}
                        </td>
                        <td className="p-3.5 text-gray-400">{order.paymentMethod || 'Manual'}</td>
                        <td className="p-3.5">
                          <Badge status={order.orderStatus} variant="order" />
                        </td>
                        <td className="p-3.5 font-mono text-[11px] text-gray-400">
                          {order.transactionId || '—'}
                        </td>
                        <td className="p-3.5 text-right space-x-2">
                          {order.orderStatus === 'PENDING_PAYMENT' && (
                            <button
                              type="button"
                              onClick={() => {
                                setPayOrder(order);
                                setPayTrxId(order.transactionId || '');
                                setPaySender(order.senderAccount || user?.phone || '');
                              }}
                              className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-md text-[11px] cursor-pointer"
                            >
                              Submit Payment
                            </button>
                          )}
                          {order.orderStatus === 'COMPLETED' && (
                            <button
                              type="button"
                              onClick={() => handleOpenReview(order)}
                              className="px-2.5 py-1 bg-white/10 hover:bg-white/15 text-gray-200 rounded-md text-[11px] cursor-pointer"
                            >
                              Review
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <EmptyState
              icon={Receipt}
              title="No orders found"
              description="You have not placed any orders yet. Check out the project marketplace to get started."
              actionLabel="Browse Marketplace"
              onAction={() => onNavigate('projects')}
            />
          )}
        </div>
      )}

      {/* TAB 3: PROFILE SETTINGS */}
      {activeTab === 'profile' && (
        <div className="max-w-2xl bg-[#0A0A0A] border border-white/10 rounded-xl p-6 space-y-6">
          <h3 className="text-base font-bold text-white">Account Details & Password</h3>
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Email Address</label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full p-2.5 bg-[#050505] border border-white/5 rounded-lg text-sm text-gray-500 cursor-not-allowed"
              />
              <span className="text-[10px] text-gray-500 mt-1 block">Email address cannot be modified.</span>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">
                Phone Number / WhatsApp
              </label>
              <input
                type="tel"
                placeholder="e.g. +8801700000000"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <h4 className="text-xs font-bold text-gray-200">Change Password (Optional)</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">Current Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={currentPassword}
                    onChange={e => setCurrentPassword(e.target.value)}
                    className="w-full p-2 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">New Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    className="w-full p-2 bg-[#050505] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={isUpdatingProfile}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isUpdatingProfile ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Review Modal */}
      <ReviewFormModal
        isOpen={isReviewModalOpen}
        onClose={() => {
          setIsReviewModalOpen(false);
          setSelectedOrderForReview(null);
          setExistingReview(null);
        }}
        order={selectedOrderForReview}
        existingReview={existingReview}
        onReviewSubmitted={handleReviewSubmitted}
      />

      {/* Submit Payment Modal for Pending Order */}
      {payOrder && (
        <Modal
          isOpen={!!payOrder}
          onClose={() => setPayOrder(null)}
          maxWidth="md"
          title={`Submit Payment for Order #${payOrder.orderNumber}`}
          subtitle={`Project: ${payOrder.project.title} • BDT ${payOrder.amount.toLocaleString()}`}
        >
          <form onSubmit={handleSubmitPendingPayment} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">
                Select Payment Method
              </label>
              <select
                value={payMethod}
                onChange={e => setPayMethod(e.target.value as any)}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs text-gray-200 focus:outline-none focus:border-blue-500"
              >
                <option value="bKash">bKash (01812-345678)</option>
                <option value="Nagad">Nagad (01712-345678)</option>
                <option value="Bank Transfer">Bank Transfer (City Bank)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">
                Sender Phone Number / Account
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 01711223344"
                value={paySender}
                onChange={e => setPaySender(e.target.value)}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">
                Transaction ID (TrxID)
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 9BK7384920"
                value={payTrxId}
                onChange={e => setPayTrxId(e.target.value)}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">
                Note / Delivery Details (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. GitHub handle @yourusername"
                value={payNote}
                onChange={e => setPayNote(e.target.value)}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPayOrder(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmittingPay}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg shadow-sm flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmittingPay ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Submit for Verification'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
