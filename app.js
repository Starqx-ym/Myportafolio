const express = require('express');
const path = require('path');
const app = express();

// AJUSTE 1: Puerto dinámico para Render
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Rutas
const paginas = [
    'inicio', 'sobre-mi', 'contacto'
];

paginas.forEach(pg => {
    app.get(`/${pg === 'inicio' ? '' : pg}`, (req, res) => {
        res.sendFile(path.join(__dirname, 'views', `${pg}.html`));
    });
});

// Ruta formulario
app.post('/enviar-contacto', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'confirmacion.html'));
});

// AJUSTE 2: Escuchar en '0.0.0.0' para que sea visible en la red
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portafolio corriendo en el puerto: ${PORT}`);
});