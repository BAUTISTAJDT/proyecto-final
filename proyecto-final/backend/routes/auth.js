const express = require('express');
const bcrypt = require('bcryptjs');

const User = require('../models/User');

const router = express.Router();

router.post('/register', async (req, res) => {

    try {

        const existe = await User.findOne({
            correo: req.body.correo
        });

        if (existe) {

            return res.json({
                mensaje: 'El correo ya existe'
            });

        }

        const passwordHash = await bcrypt.hash(
            req.body.password,
            10
        );

        const user = new User({

            nombre: req.body.nombre,
            correo: req.body.correo,
            password: passwordHash

        });

        await user.save();

        res.json({
            mensaje: 'Usuario registrado correctamente'
        });

    } catch (error) {

        res.json({
            mensaje: error.message
        });

    }

});

router.post('/login', async (req, res) => {

    try {

        const user = await User.findOne({
            correo: req.body.correo
        });

        if (!user) {

            return res.json({
                mensaje: 'Usuario no encontrado'
            });

        }

        const validPassword = await bcrypt.compare(
            req.body.password,
            user.password
        );

        if (!validPassword) {

            return res.json({
                mensaje: 'Contraseña incorrecta'
            });

        }

        res.json({
            mensaje: 'Login exitoso'
        });

    } catch (error) {

        res.json({
            mensaje: error.message
        });

    }

});

module.exports = router;