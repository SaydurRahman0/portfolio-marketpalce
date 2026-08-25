import { Response } from 'express';
import { db } from '../db.js';
import { AuthRequest } from '../middleware/auth.js';

export const getDashboardStats = async (req: AuthRequest, res: Response) => {
  try {
    const stats = await db.getDashboardStats();
    return res.json({
      success: true,
      stats,
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch dashboard statistics.' });
  }
};

export const getAdminUsers = async (req: AuthRequest, res: Response) => {
  try {
    const { search } = req.query;
    let users = await db.getAllUsers();

    if (search && typeof search === 'string') {
      const q = search.toLowerCase().trim();
      users = users.filter(
        u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.phone.includes(q)
      );
    }

    // Attach purchase statistics for each customer
    const allOrders = await db.getAllOrders();
    const usersWithStats = users.map(user => {
      const userOrders = allOrders.filter(o => o.customerId === user.id);
      const completedOrders = userOrders.filter(o => o.orderStatus === 'COMPLETED' || o.paymentStatus === 'VERIFIED');
      const totalSpent = completedOrders.reduce((sum, o) => sum + (o.amount || 0), 0);

      return {
        ...user,
        totalOrdersCount: userOrders.length,
        completedOrdersCount: completedOrders.length,
        totalSpent,
      };
    });

    return res.json({
      success: true,
      count: usersWithStats.length,
      users: usersWithStats,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch users.' });
  }
};

export const toggleUserStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    const user = await db.findUserById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (user.role === 'admin' && req.user?.id === user.id && isActive === false) {
      return res.status(400).json({ success: false, message: 'You cannot disable your own admin account.' });
    }

    const updated = await db.updateUser(id, { isActive: !!isActive });
    return res.json({
      success: true,
      message: `User status changed to ${isActive ? 'Active' : 'Disabled'}.`,
      user: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update user status.' });
  }
};

export const deleteUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const user = await db.findUserById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (user.role === 'admin') {
      return res.status(400).json({ success: false, message: 'Admin accounts cannot be deleted directly.' });
    }

    await db.deleteUser(id);
    return res.json({
      success: true,
      message: 'User deleted successfully.',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to delete user.' });
  }
};
