import { faker } from '@faker-js/faker';

const crearCancion = () => {
    return {
        id: faker.string.uuid(),
        titulo: faker.music.songName(),
        artista: faker.person.fullName(),
        album: faker.word.words({ count: 2 }),
        duracion: `${faker.number.int({ min: 100, max: 500 })}segundos`,
        genero: faker.music.genre(),
        fechaLanzamiento: faker.date.past().toISOString().split('T')[0]
    };
};

const listaCanciones = Array.from({ length: 10 }, () => crearCancion());

const cancionesController = {
        traerCanciones: (req, res) => {
        res.statusMessage = "Todo ok";
        res.status(200).json(listaCanciones);
    },

    traerCancionPorId: (req, res) => {
        const id = req.params.id;
        const encontrada = listaCanciones.find(c => c.id === id);

    if (!encontrada) {
        return res.status(404).json({ message: "No hay cancion con este id" });
    }

    res.status(200).json(encontrada);
    }
};

export { listaCanciones };
export default cancionesController;
