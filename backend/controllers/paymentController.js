import Stripe from 'stripe';
import config from '../config/config.js';
import Order from '../models/Order.js';

const stripe = new Stripe(config.stripe.secretKey);

export const processStripePayment = async (req, res, next) => {
  try {
    const { orderId, token } = req.body;

    if (!orderId || !token) {
      return res.status(400).json({
        success: false,
        message: 'Please provide orderId and token',
      });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    const charge = await stripe.charges.create({
      amount: Math.round(order.totalAmount * 100), // Amount in cents
      currency: 'usd',
      source: token,
      description: `Order ${order.orderNumber} - ${order.userId}`,
      metadata: {
        orderId: order._id.toString(),
        orderNumber: order.orderNumber,
      },
    });

    // Update order
    order.paymentStatus = 'completed';
    order.transactionId = charge.id;
    order.status = 'processing';
    await order.save();

    res.status(200).json({
      success: true,
      message: 'Payment processed successfully',
      data: {
        orderId: order._id,
        transactionId: charge.id,
        status: 'completed',
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyPayment = async (req, res, next) => {
  try {
    const { orderId, transactionId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    const charge = await stripe.charges.retrieve(transactionId);

    if (charge.status === 'succeeded') {
      order.paymentStatus = 'completed';
      order.status = 'processing';
      await order.save();

      res.status(200).json({
        success: true,
        message: 'Payment verified',
        data: {
          status: 'verified',
          order,
        },
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Payment verification failed',
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getPaymentMethods = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: [
        { id: 'credit-card', name: 'Credit Card' },
        { id: 'paypal', name: 'PayPal' },
        { id: 'debit-card', name: 'Debit Card' },
        { id: 'wallet', name: 'Wallet' },
      ],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const refundPayment = async (req, res, next) => {
  try {
    const { orderId, reason } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    if (!order.transactionId) {
      return res.status(400).json({
        success: false,
        message: 'No transaction found for this order',
      });
    }

    const refund = await stripe.refunds.create({
      charge: order.transactionId,
      reason: reason || 'requested_by_customer',
    });

    order.paymentStatus = 'refunded';
    order.status = 'cancelled';
    await order.save();

    res.status(200).json({
      success: true,
      message: 'Refund processed successfully',
      data: {
        refundId: refund.id,
        status: 'refunded',
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
