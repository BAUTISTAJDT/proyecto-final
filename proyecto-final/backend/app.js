const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/proyectoFinal')
.then(() => console.log('Mongo conectado'))
.catch(err => console.log(err));

app.use('/api/auth', authRoutes);

app.get('/', (req,res)=>{
    res.send('Servidor funcionando');
});

app.listen(3000, ()=>{
    console.log('Servidor corriendo en puerto 3000');
});