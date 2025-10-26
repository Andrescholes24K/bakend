
import { Request, Response } from 'express';
import Employee from '../models/Employee';

export const getEmployees = async (req: Request, res: Response) => {
  try {
    const employees = await Employee.findAll();
    res.json(employees);
  } catch (error) {
    res.status(500).json({ error: 'Error getting employees' });
  }
};

export const createEmployee = async (req: Request, res: Response) => {
  const { name, role } = req.body;
  try {
    const employee = await Employee.create({ name, role });
    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ error: 'Error creating employee' });
  }
};

export const updateEmployee = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, role } = req.body;
  try {
    const employee = await Employee.findByPk(id);
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    employee.name = name;
    employee.role = role;
    await employee.save();
    res.json(employee);
  } catch (error) {
    res.status(500).json({ error: 'Error updating employee' });
  }
};

export const deleteEmployee = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const employee = await Employee.findByPk(id);
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    await employee.destroy();
    res.json({ message: 'Employee deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting employee' });
  }
};
