const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const express = require('express');
const cors = require('cors');

const app = express();

const allowedOrigins = process.env.FRONTEND_URL 
  ? [process.env.FRONTEND_URL, 'http://localhost:5173']
  : '*';

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin) || allowedOrigins === '*') {
      callback(null, true);
    } else {
      callback(new Error('Bloqueado por CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  credentials: true,
  optionsSuccessStatus: 204
};

app.use(cors(corsOptions));
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/usuarios', require('./routes/usuarios'));
app.use('/api/pacientes', require('./routes/pacientes'));
app.use('/api/profesionales', require('./routes/profesionales'));
app.use('/api/actividades', require('./routes/actividades'));
app.use('/api/calificaciones', require('./routes/calificaciones'));
app.use('/api/medicamentos', require('./routes/medicamentos'));
app.use('/api/emociones', require('./routes/emociones'));
app.use('/api/emergencias', require('./routes/emergencias'));
app.use('/api/familiares', require('./routes/familiares'));
app.use('/api/dashboards', require('./routes/dashboards'));
app.use('/api/medicacion-tomada', require('./routes/medicacion-tomada'));
app.use('/api/actividades-calma', require('./routes/actividades-calma'));
app.use('/api/citas', require('./routes/citas'));
app.use('/api/vigilancia-peso', require('./routes/vigilancia-peso'));

app.get('/', (req, res) => {
  res.json({ message: 'API BIOPSYCHE funcionando' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor API escuchando en puerto ${PORT}`);
});

