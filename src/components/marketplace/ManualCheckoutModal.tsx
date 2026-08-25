import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api, ApiError } from '../../lib/api';
import { IOrder, IProject, ISiteSettings } from '../../types';
import { Modal } from '../common/Modal';
import {
  CreditCard,
  Copy,
  Check,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Loader2,
  FileCheck2,
  AlertCircle,
  QrCode,
  Lock,
} from 'lucide-react';

interface ManualCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: IProject | null;
  settings?: ISiteSettings | null;
  onOrderCreated: (order: IOrder) => void;
}

export const ManualCheckoutModal: React.FC<ManualCheckoutModalProps> = ({
  isOpen,
  onClose,
  project,
  settings,
  onOrderCreated,
}) => {
  const { user, isAuthenticated, openAuthModal } = useAuth();
  const { success, error: toastError } = useToast();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [paymentMethod, setPaymentMethod] = useState<'bKash' | 'Nagad' | 'Bank Transfer'>('bKash');
  const [transactionId, setTransactionId] = useState('');
  const [senderAccount, setSenderAccount] = useState(user?.phone || '');
  const [customerNote, setCustomerNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<IOrder | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!project) return null;

  const isFree = project.isFree || project.price === 0;

  const paymentAccounts = settings?.paymentAccounts || {
    bkash: { type: 'Personal & Merchant', number: '01812-345678', note: 'Send Money or Payment' },
    nagad: { type: 'Personal', number: '01712-345678', note: 'Send Money with Order Number in Reference' },
    bank: {
      bankName: 'City Bank Ltd.',
      accountName: 'Saydur Rahman',
      accountNumber: '1102938475001',
      branch: 'Gulshan Branch, Dhaka',
      routingNumber: '225272183',
      note: 'BEFTN / NPSB / Instant Online Transfer',
    },
  };

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleCreateOrder = async () => {
    if (!isAuthenticated) {
      onClose();
      openAuthModal('login');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      if (isFree) {
        // Free project claim
        const res = await api.createOrder({
          projectId: project.id,
          paymentMethod: 'Free Download',
        });
        if (res.order) {
          setCreatedOrder(res.order);
          onOrderCreated(res.order);
          success('Project claimed successfully!', 'Access unlocked in your customer dashboard.');
          setStep(3);
        }
      } else {
        // Paid project - proceed to payment instructions
        const res = await api.createOrder({
          projectId: project.id,
          paymentMethod,
        });
        if (res.order) {
          setCreatedOrder(res.order);
          onOrderCreated(res.order);
          setStep(2);
        }
      }
    } catch (err: any) {
      const msg = err instanceof ApiError ? err.message : 'Could not create order.';
      setErrorMsg(msg);
      toastError('Order Error', msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createdOrder) return;

    if (!transactionId.trim() || !senderAccount.trim()) {
      setErrorMsg('Transaction ID and Sender Account / Phone Number are required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await api.submitPayment(createdOrder.id, {
        paymentMethod,
        transactionId: transactionId.trim(),
        senderAccount: senderAccount.trim(),
        customerNote: customerNote.trim(),
      });

      if (res.order) {
        setCreatedOrder(res.order);
        onOrderCreated(res.order);
        success('Payment submitted successfully!', 'Admin will verify your transaction shortly.');
        setStep(3);
      }
    } catch (err: any) {
      const msg = err instanceof ApiError ? err.message : 'Payment submission failed.';
      setErrorMsg(msg);
      toastError('Submission Error', msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setTransactionId('');
    setSenderAccount('');
    setCustomerNote('');
    setErrorMsg('');
    setCreatedOrder(null);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      maxWidth="lg"
      title={
        step === 1
          ? isFree
            ? 'Claim Free Open-Source Project'
            : 'Order & Purchase Project'
          : step === 2
          ? 'Manual Payment Instructions'
          : 'Order Confirmation'
      }
      subtitle={
        step === 1
          ? `Review order summary for "${project.title}"`
          : step === 2
          ? `Order #${createdOrder?.orderNumber || 'Pending'} • Send payment via ${paymentMethod}`
          : 'Your order details have been securely recorded'
      }
    >
      <div className="space-y-6">
        {/* Step Indicator */}
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                step >= 1 ? 'bg-blue-600 text-white' : 'bg-white/10 text-gray-400'
              }`}
            >
              1
            </span>
            <span className="text-xs font-semibold text-gray-300">Summary</span>
          </div>
          <div className="h-0.5 flex-1 mx-3 bg-white/10" />
          <div className="flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                step >= 2 ? 'bg-blue-600 text-white' : 'bg-white/10 text-gray-400'
              }`}
            >
              2
            </span>
            <span className="text-xs font-semibold text-gray-300">Payment</span>
          </div>
          <div className="h-0.5 flex-1 mx-3 bg-white/10" />
          <div className="flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                step === 3 ? 'bg-emerald-600 text-white' : 'bg-white/10 text-gray-400'
              }`}
            >
              3
            </span>
            <span className="text-xs font-semibold text-gray-300">Confirmed</span>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-300 flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* STEP 1: SUMMARY */}
        {step === 1 && (
          <div className="space-y-5">
            {/* Project Summary Card */}
            <div className="p-4 bg-[#050505] border border-white/10 rounded-xl flex flex-col sm:flex-row gap-4 items-start">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full sm:w-28 h-20 object-cover rounded-lg shrink-0"
              />
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">
                  {project.category.replace(/-/g, ' ')}
                </span>
                <h4 className="text-sm font-semibold text-white line-clamp-1">{project.title}</h4>
                <p className="text-xs text-gray-400 line-clamp-2 mt-0.5">
                  {project.shortDescription}
                </p>
              </div>
              <div className="sm:text-right shrink-0">
                <p className="text-xs text-gray-500">Price</p>
                <p className="text-base font-extrabold text-blue-400">
                  {isFree ? 'FREE' : `BDT ${project.price.toLocaleString()}`}
                </p>
              </div>
            </div>

            {/* Included in this package */}
            <div className="p-4 bg-[#0A0A0A] border border-white/10 rounded-xl space-y-2">
              <p className="text-xs font-bold text-gray-200">Included Deliverables:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Complete production source code</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Private GitHub repository access</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Step-by-step setup documentation</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Direct WhatsApp support from developer</span>
                </li>
              </ul>
            </div>

            {/* If paid, choose payment method preview */}
            {!isFree && (
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-2">
                  Select Preferred Payment Method:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['bKash', 'Nagad', 'Bank Transfer'] as const).map(method => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`p-3 rounded-lg border text-center transition-all cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-blue-600/10 border-blue-500 text-blue-300 ring-1 ring-blue-500/30'
                          : 'bg-[#050505] border-white/10 text-gray-400 hover:border-white/20 hover:text-gray-200'
                      }`}
                    >
                      <p className="text-xs font-bold">{method}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">Manual Transfer</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!isAuthenticated && (
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-300 flex items-center justify-between">
                <span>Please log in or register to place your order.</span>
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-lg text-xs cursor-pointer"
                >
                  Log In
                </button>
              </div>
            )}

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleCreateOrder}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg shadow-sm shadow-blue-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isFree ? (
                <>
                  <span>Claim Free Repository Access</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Proceed to Payment Instructions</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}

        {/* STEP 2: MANUAL PAYMENT INSTRUCTIONS & SUBMISSION */}
        {step === 2 && createdOrder && (
          <form onSubmit={handleSubmitPayment} className="space-y-5">
            {/* Account Details Box */}
            <div className="p-4 bg-[#050505] border border-white/10 rounded-xl space-y-3">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-xs font-bold text-white">
                  {paymentMethod} Payment Instructions
                </span>
                <span className="text-xs font-bold text-blue-400">
                  Amount: BDT {createdOrder.amount.toLocaleString()}
                </span>
              </div>

              {paymentMethod === 'bKash' && (
                <div className="space-y-2 text-xs">
                  <p className="text-gray-400 leading-relaxed">
                    1. Open your bKash App or dial *247#
                    <br />
                    2. Select <strong>Send Money</strong> (Personal) or <strong>Payment</strong>
                    <br />
                    3. Send exact amount <strong>BDT {createdOrder.amount.toLocaleString()}</strong> to:
                  </p>
                  <div className="p-2.5 bg-[#0A0A0A] border border-white/10 rounded-lg flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-emerald-400">
                      {paymentAccounts.bkash.number}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(paymentAccounts.bkash.number, 'bkash')}
                      className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 rounded-lg text-xs flex items-center gap-1 cursor-pointer"
                    >
                      {copiedField === 'bkash' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedField === 'bkash' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <p className="text-[11px] text-gray-500">
                    Use Order Number <strong>{createdOrder.orderNumber}</strong> as reference.
                  </p>
                </div>
              )}

              {paymentMethod === 'Nagad' && (
                <div className="space-y-2 text-xs">
                  <p className="text-gray-400 leading-relaxed">
                    1. Open Nagad App or dial *167#
                    <br />
                    2. Select <strong>Send Money</strong>
                    <br />
                    3. Send exact amount <strong>BDT {createdOrder.amount.toLocaleString()}</strong> to:
                  </p>
                  <div className="p-2.5 bg-[#0A0A0A] border border-white/10 rounded-lg flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-emerald-400">
                      {paymentAccounts.nagad.number}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(paymentAccounts.nagad.number, 'nagad')}
                      className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 rounded-lg text-xs flex items-center gap-1 cursor-pointer"
                    >
                      {copiedField === 'nagad' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedField === 'nagad' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              )}

              {paymentMethod === 'Bank Transfer' && (
                <div className="space-y-2 text-xs text-gray-300">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-gray-500 block text-[10px]">Bank Name</span>
                      <span className="font-semibold">{paymentAccounts.bank.bankName}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-[10px]">Account Name</span>
                      <span className="font-semibold">{paymentAccounts.bank.accountName}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-[10px]">Account Number</span>
                      <span className="font-mono font-bold text-emerald-400">
                        {paymentAccounts.bank.accountNumber}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-[10px]">Branch / Routing</span>
                      <span>{paymentAccounts.bank.branch}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Payment Submission Form Fields */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white">
                Submit Your Transaction Information:
              </h4>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Sender Number / Account
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 01711223344 or Account Holder Name"
                  value={senderAccount}
                  onChange={e => setSenderAccount(e.target.value)}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Transaction ID (TrxID)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 9BK7384920 or Reference Code"
                  value={transactionId}
                  onChange={e => setTransactionId(e.target.value)}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  GitHub Username / Delivery Notes (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. @my-github-username for repository invitation"
                  value={customerNote}
                  onChange={e => setCustomerNote(e.target.value)}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Submit Payment for Verification</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER CONFIRMED */}
        {step === 3 && createdOrder && (
          <div className="text-center space-y-4 py-2">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center shadow-lg">
              <FileCheck2 className="w-8 h-8" />
            </div>

            <div>
              <h4 className="text-base font-semibold text-white">
                {isFree ? 'Project Unlocked!' : 'Payment Submitted Successfully!'}
              </h4>
              <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto leading-relaxed">
                {isFree
                  ? 'Your open-source access is ready. You can download and access the repository from your dashboard.'
                  : `Order #${createdOrder.orderNumber} is now in verification. Admin will verify your Transaction ID and grant full source access.`}
              </p>
            </div>

            <div className="p-3.5 bg-[#050505] border border-white/10 rounded-lg max-w-xs mx-auto text-left text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-gray-500">Order Number:</span>
                <span className="font-mono font-bold text-white">{createdOrder.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Status:</span>
                <span className="font-semibold text-emerald-400">{createdOrder.orderStatus}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg shadow-sm transition-all cursor-pointer"
            >
              Done & View in Dashboard
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
};
