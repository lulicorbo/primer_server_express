import { faker } from '@faker-js/faker';
import { listaCanciones } from './canciones.controller.js';

const crearPlaylist = () => {
    const cantidad = faker.number.int({ min: 3, max: 10 });

    const cancionesRandom = Array.from(
        { length: cantidad },
        () => faker.helpers.arrayElement(listaCanciones)
    );

    return {
        idPlaylist: faker.string.uuid(),
        nombre: faker.word.words({ count: 3 }),
        descripcion: faker.lorem.sentence(),
        canciones: cancionesRandom,
        creador: faker.person.fullName(),
        fechaCreacion: faker.date.past().toISOString().split('T')[0],
    };
};

const listaPlaylists = Array.from({ length: 3 }, () => crearPlaylist());

const playlistController = {
    traerPlaylists: (req, res) => {
        res.status(200).json(listaPlaylists);
},

    traerPlaylistPorId: (req, res) => {
        const id = req.params.id;
        const encontrada = listaPlaylists.find(pl => pl.idPlaylist === id);

        if (!encontrada) {
        return res.status(404).json({ message: "No hay playlist con ese id" });
        }

        res.status(200).json(encontrada);
    }
};

export default playlistController;

