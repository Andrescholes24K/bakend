
import { Request, Response } from 'express';
import Plan from '../models/Plan';

export const getPlans = async (req: Request, res: Response) => {
  try {
    const plans = await Plan.findAll();
    res.json(plans);
  } catch (error) {
    res.status(500).json({ error: 'Error getting plans' });
  }
};

export const createPlan = async (req: Request, res: Response) => {
  const { name, price, duration } = req.body;
  try {
    const plan = await Plan.create({ name, price, duration });
    res.status(201).json(plan);
  } catch (error) {
    res.status(500).json({ error: 'Error creating plan' });
  }
};

export const updatePlan = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, price, duration } = req.body;
  try {
    const plan = await Plan.findByPk(id);
    if (!plan) {
      return res.status(404).json({ error: 'Plan not found' });
    }
    plan.name = name;
    plan.price = price;
    plan.duration = duration;
    await plan.save();
    res.json(plan);
  } catch (error) {
    res.status(500).json({ error: 'Error updating plan' });
  }
};

export const deletePlan = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const plan = await Plan.findByPk(id);
    if (!plan) {
      return res.status(404).json({ error: 'Plan not found' });
    }
    await plan.destroy();
    res.json({ message: 'Plan deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting plan' });
  }
};
