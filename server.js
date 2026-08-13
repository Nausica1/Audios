const express = require('express');
const { exec } = require('child_process');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/search', (req, res) => {
    const query = req.query.q;
    if (!query) {
        return res.status(400).send('Error: Consulta vacia');
    }

    console.log(`Buscando audio para: ${query}`);

    const command = `npx yt-dlp "ytsearch1:${query}" -f "ba/b" --get-url`;

    exec(command, (error, stdout, stderr) => {
        if (error || !stdout) {
            console.error(`Error procesando yt-dlp: ${error ? error.message : stderr}`);
            return res.status(500).send('Error al extraer audio');
        }

        const streamUrl = stdout.trim().split('\n')[0];
        console.log(`Stream encontrado exitosamente.`);

        res.setHeader('Content-Type', 'text/plain');
        res.send(streamUrl);
    });
});

app.listen(PORT, () => {
    console.log(`Servidor Bridge LSL escuchando en el puerto ${PORT}`);
});
