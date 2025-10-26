
import express from 'express';
import bodyParser from 'body-parser';
import sequelize from './config/database';
import authRoutes from './routes/auth';
import employeeRoutes from './routes/employees';
import planRoutes from './routes/plans';
import paymentRoutes from './routes/payments';

const app = express();

app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/payments', paymentRoutes);

const PORT = process.env.PORT || 3000;

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
