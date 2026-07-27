import express from 'express';
import { router } from './routes/taskRoutes';

const app = express();
const PORTA = 3333;

app.use(express.json());

app.use(router);

app.listen(PORTA, () => {
  console.log(`🚀 Servidor rodando na porta ${PORTA}`);
});