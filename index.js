const express = require('express');
const app = express();

app.use(express.json());

const mahasiswa = [
    {
        nim: "001",
        name: "Andi",
    },
    {
        nim: "002",
        name: "Budi",
    },
    {
        nim: "003",
        name: "Didi",
    },
];

app.post('/', (req, res) => {
    mahasiswa.push(req.body);

    return res.status(201).json(req.body);
});

app.get('/', (req, res) => {
    return res.json(mahasiswa);
});

app.put('/', (req, res) => {
    const { nim } = req.body;
    const index = mahasiswa.findIndex((mhs) => mhs.nim === nim);
    mahasiswa[index] = req.body;

    return res.json({ msg: 'success' });
});

app.delete('/:nim', (req, res) => {
    const { nim } = req.params;
    const index = mahasiswa.findIndex((mhs) => mhs.nim === nim);
    mahasiswa.splice(index, 1);

    return res.json({ msg: 'success' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on http://localhost:${port}`));