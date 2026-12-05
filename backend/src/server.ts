import path from 'path';
import express from 'express';
import { corsMiddleware, errorHandler, notFound, requestLogger } from './middlewares';
import routes from './routes';

const app = express();
const PORT = Number(process.env.PORT) || 3333;

app.use(corsMiddleware);
app.use(express.json({ limit: '10kb' }));
app.use(requestLogger);

// API
app.use('/api', routes);
app.use('/api', notFound);

// Front-end estático servido pelo próprio Express: http://localhost:3333
// (Se preferir rodar o front separado, use o Live Server na pasta frontend/;
//  o app.js detecta a API em http://localhost:3333 automaticamente.)
app.use(express.static(path.resolve(__dirname, '../../frontend')));

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Portfólio rodando em http://localhost:${PORT}  (API em /api/health)`);
});
