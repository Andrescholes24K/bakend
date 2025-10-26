
import { Request, Response } from 'express';
import Payment from '../models/Payment';

export const getPayments = async (req: Request, res: Response) => {
  try {
    const payments = await Payment.findAll();
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: 'Error getting payments' });
  }
};

export const createPayment = async (req: Request, res: Response) => {
  const { userId, planId, amount } = req.body;
  try {
    const payment = await Payment.create({ userId, planId, amount });
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ error: 'Error creating payment' });
  }
};
