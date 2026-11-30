import express from 'express';
import cors from 'cors';

const app = express(); //crea la aplicación de express

app.use(cors());
app.use(express.json());
//ruta inicial para verificar que la API funciona correctamente
app.get('/', (req, res) => {
  res.send('Api funcionando');
});

//Puerto en el que se ejecutará la aplicación
const PORT = 3000;
app.listen(PORT, () => {
  console.log('Servidor en http://localhost:3000');
});



