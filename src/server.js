import express from 'express';
import { consumirApiPlanejada } from './api/consumirApiPlanejada.js';
import { provedorFalso } from './fake/provedorFalso.js';

const app = express();
app.use(express.json());

app.post('/api/posts', async (req, res) => {
  const config = req.body;
  const resultado = await consumirApiPlanejada(provedorFalso, config);
  res.status(resultado.status || 500).json(resultado);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
