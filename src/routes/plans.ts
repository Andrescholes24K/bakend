
import { Router } from 'express';
import { getPlans, createPlan, updatePlan, deletePlan } from '../controllers/PlanController';
import { auth } from '../middleware/auth';

const router = Router();

router.get('/', auth, getPlans);
router.post('/', auth, createPlan);
router.put('/:id', auth, updatePlan);
router.delete('/:id', auth, deletePlan);

export default router;
