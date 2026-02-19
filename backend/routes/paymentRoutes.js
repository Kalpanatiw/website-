import express from 'express';
import * as paymentController from '../controllers/paymentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/methods', paymentController.getPaymentMethods);
router.post('/process-stripe', paymentController.processStripePayment);
router.post('/verify', paymentController.verifyPayment);
router.post('/refund', paymentController.refundPayment);

export default router;
