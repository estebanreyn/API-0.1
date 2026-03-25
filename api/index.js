
const cors = require ('cors')
const express = require ('express');
const productsRouter = require('./Products')
const app = express();

app.use(express.json());

app.use('/products', productsRouter)

app.use(cors({
    origin:['http://localhost:5500', 'http://127.0.0.1:5500']
}))

app.get('/', (req, res) => {
    res.status(201).send('hello world')
})

app.get('/about', (req, res) => {
    res.status(201).send('This is the about page')
})

app.get('/message', (req, res) => {
    res.json({message: "hello from my express backend"})
})

app.post('/message', (req, res) => {
    const {name, message} = req.body

    console.log('new message: ', name, message)
    res.json({message: 'thank you for that message'})
}) 

app.listen(4000, () => {
    console.log('Server is running')
})
