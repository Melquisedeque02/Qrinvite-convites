const express = require('express');
const cors = require('cors');
require('./config/database');
const convitesRoutes = require('./routes/convitesRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// CORS CONFIGURADO PARA TODAS AS ORIGENS (IMPORTANTE PARA TESTE)
app.use(cors({
  origin: '*', // Permite todas as origens
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());/////////////////////////

// 🔥 🔥 🔥 ADICIONE ESTA ROTA DE TESTE AQUI 🔥 🔥 🔥
app.get('/api/test-convites', async (req, res) => {
  try {
    console.log('🧪 Rota de teste chamada!');
    const Convite = require('./models/Convite');
    const convites = await Convite.buscarTodos();
    res.json({ 
      success: true, 
      count: convites.length,
      convites 
    });
  } catch (error) {
    console.error('❌ Erro na rota de teste:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});


/////////////////////////////////////////////
// Routes
app.use('/api', convitesRoutes);

// Rota de teste melhorada
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 Wedding Invites API está funcionando!',
    timestamp: new Date().toISOString(),
    ip: req.ip,
    host: req.get('host')
  });
});

// Rota de saúde
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK',
    serverTime: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Rota para testar CORS
app.get('/api/test', (req, res) => {
  res.json({ 
    message: '✅ CORS está funcionando!',
    clientIP: req.ip,
    timestamp: new Date().toISOString()
  });
});

// INICIE O SERVIDOR EM 0.0.0.0 (IMPORTANTE!)
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Servidor rodando na porta ${PORT}`);
  console.log(`📱 Local: http://localhost:${PORT}/api`);
  console.log(`🌐 Rede: http://SEU_IP:${PORT}/api`); // SUBSTITUA SEU_IP
  console.log('💾 Banco de dados MySQL');
  console.log('🔧 CORS habilitado para todas as origens');
});