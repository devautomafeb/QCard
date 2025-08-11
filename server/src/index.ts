import express from 'express';
import cors from 'cors';

const app = express()
app.use(cors())
app.use(express.json())

app.get('/qcard',(req, res) => {
    res.json({message: 'Olá estudante, este é o seu app de estudos.'})
})

const PORT = '3001';

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
})

