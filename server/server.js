import express from 'express';
import routeCancion from './routes/canciones.routes.js';
import routePlaylist from './routes/playlist.routes.js';

const app = express();
const PORT = 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/cancion', routeCancion);
app.use('/api/playlist', routePlaylist);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
