
import { Router } from 'express';
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from '../controllers/EmployeeController';
import { auth } from '../middleware/auth';

const router = Router();

router.get('/', auth, getEmployees);
router.post('/', auth, createEmployee);
router.put('/:id', auth, updateEmployee);
router.delete('/:id', auth, deleteEmployee);

export default router;
