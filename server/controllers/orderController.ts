import { Request, Response } from 'express';
import { db } from '../db.js';
import { AuthRequest } from '../middleware/auth.js';

export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Please log in to purchase or claim projects.' });
    }

    const { projectId, paymentMethod, transactionId, senderAccount, customerNote } = req.body;

    if (!projectId) {
      return res.status(400).json({ success: false, message: 'Project ID is required.' });
    }

    const project = await db.getProjectById(projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    // Check if customer already has a pending or completed order for this project
    const existingOrders = await db.getOrdersByCustomerId(req.user.id);
    const completedExisting = existingOrders.find(
      o => o.projectId === project.id && (o.orderStatus === 'COMPLETED' || o.orderStatus === 'PAYMENT_VERIFIED')
    );

    if (completedExisting) {
      return res.status(200).json({
        success: true,
        message: 'You already own this project.',
        order: completedExisting,
        alreadyOwned: true,
      });
    }

    const order = await db.createOrder({
      customerId: req.user.id,
      customer: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        phone: req.user.phone,
      },
      projectId: project.id,
      project: {
        id: project.id,
        title: project.title,
        slug: project.slug,
        price: project.price,
        thumbnail: project.thumbnail,
        isFree: project.isFree,
      },
      paymentMethod: project.isFree ? 'Free Download' : (paymentMethod || 'bKash'),
      transactionId: transactionId || '',
      senderAccount: senderAccount || '',
      customerNote: customerNote || '',
    });

    return res.status(201).json({
      success: true,
      message: project.isFree
        ? 'Project claimed successfully!'
        : 'Order created! Please complete payment to get instant access.',
      order,
    });
  } catch (error) {
    console.error('Create order error:', error);
    return res.status(500).json({ success: false, message: 'Failed to create order.' });
  }
};

export const getMyOrders = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated.' });
    }

    const orders = await db.getOrdersByCustomerId(req.user.id);
    return res.json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch customer orders.' });
  }
};

export const getOrderById = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated.' });
    }

    const { id } = req.params;
    const order = await db.getOrderById(id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    // Permission check: only admin or the order owner can view
    if (req.user.role !== 'admin' && order.customerId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Forbidden: Access denied to this order.' });
    }

    return res.json({
      success: true,
      order,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch order.' });
  }
};

export const submitPayment = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated.' });
    }

    const { id } = req.params;
    const { paymentMethod, transactionId, senderAccount, customerNote } = req.body;

    if (!transactionId || !senderAccount) {
      return res.status(400).json({
        success: false,
        message: 'Transaction ID and Sender Account/Number are required for payment verification.',
      });
    }

    const order = await db.getOrderById(id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    if (order.customerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    const updated = await db.updateOrder(id, {
      paymentMethod: paymentMethod || order.paymentMethod,
      transactionId,
      senderAccount,
      customerNote: customerNote || order.customerNote,
      paymentStatus: 'SUBMITTED',
      orderStatus: 'PAYMENT_SUBMITTED',
    });

    return res.json({
      success: true,
      message: 'Payment information submitted successfully. Admin will verify shortly.',
      order: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to submit payment details.' });
  }
};

export const adminGetAllOrders = async (req: AuthRequest, res: Response) => {
  try {
    const { status, paymentMethod, search } = req.query;

    const filter: any = {};
    if (status && typeof status === 'string') filter.status = status;
    if (paymentMethod && typeof paymentMethod === 'string') filter.paymentMethod = paymentMethod;
    if (search && typeof search === 'string') filter.search = search;

    const orders = await db.getAllOrders(filter);
    return res.json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch admin orders.' });
  }
};

export const adminUpdateOrderStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { orderStatus, paymentStatus, adminNote, deliveryInfo } = req.body;

    const existingOrder = await db.getOrderById(id);
    if (!existingOrder) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    const updates: any = {};
    if (orderStatus) updates.orderStatus = orderStatus;
    if (paymentStatus) updates.paymentStatus = paymentStatus;
    if (adminNote !== undefined) updates.adminNote = adminNote;
    if (deliveryInfo) updates.deliveryInfo = deliveryInfo;

    // If marked as completed, make sure delivery info exists or provide standard repository access
    if (orderStatus === 'COMPLETED') {
      const project = await db.getProjectById(existingOrder.projectId);
      if (project && (!existingOrder.deliveryInfo || !existingOrder.deliveryInfo.downloadUrl)) {
        updates.deliveryInfo = {
          githubAccessUrl: project.deliveryUrl || project.githubUrl,
          downloadUrl: `https://downloads.devcraft.io/${project.slug}-v1.0.zip`,
          instructions: project.deliveryNotes || 'Full source code & setup documentation unlocked.',
          ...deliveryInfo,
        };
      }
    }

    const updated = await db.updateOrder(id, updates);
    return res.json({
      success: true,
      message: `Order status updated to ${orderStatus || existingOrder.orderStatus}.`,
      order: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update order status.' });
  }
};

export const adminVerifyPayment = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { isVerified, adminNote } = req.body;

    const existingOrder = await db.getOrderById(id);
    if (!existingOrder) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    const project = await db.getProjectById(existingOrder.projectId);

    let updates: any = {};
    if (isVerified) {
      updates = {
        paymentStatus: 'VERIFIED',
        orderStatus: 'COMPLETED',
        adminNote: adminNote || 'Payment verified via manual transaction lookup. Full access granted.',
        deliveryInfo: {
          githubAccessUrl: project?.deliveryUrl || project?.githubUrl || 'https://github.com/saydurrahman5329',
          downloadUrl: `https://downloads.devcraft.io/${project?.slug || 'project'}-release.zip`,
          instructions: project?.deliveryNotes || 'Thank you for your purchase! Repository access and ZIP archive ready.',
        },
      };
    } else {
      updates = {
        paymentStatus: 'REJECTED',
        orderStatus: 'CANCELLED',
        adminNote: adminNote || 'Transaction verification failed. Please check Transaction ID or contact via WhatsApp.',
      };
    }

    const updated = await db.updateOrder(id, updates);
    return res.json({
      success: true,
      message: isVerified ? 'Payment verified and order marked COMPLETED.' : 'Payment rejected.',
      order: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to verify payment.' });
  }
};
