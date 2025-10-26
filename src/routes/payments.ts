
import { Router } from 'express';
import { getPayments, createPayment } from '../controllers/PaymentController';
import { auth } from '../middleware/auth';

const router = Router();

router.get('/', auth, getPayments);
router.post('/', auth, createPayment);

export default router;
