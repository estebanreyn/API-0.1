const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
    res.json([
        {
            id: 1,
            name: 'pedro',
            price: 100
        },
        {
            id: 2,
            name: 'miguel',
            price: 200
        }
    ])
})

router.get('/special', (req, res) =>{
    const specialProduct = {
        name: 'Codigo2GO JS',
        price: '2356'
    }
    res.json(specialProduct)
})

router.get('/:id', (req, res) => {
    const id = Number(req.params.id)

    const products = [
        {
            id: 1,
            name: 'pedro',
            price: 1000
        },
        {
            id: 2,
            name: 'miguel',
            price: 2000
        }
    ]

    const requestedProdct = products.find((products) => products.id === id)
    res.json(requestedProdct)
})

router.post('/', (req, res) => {
    const { name, price } = req.body
    const newProduct = {
        name,
        price
    }
    console.log(newProduct)
    res.json({messag: "NewProduct Added", product: newProduct})
})

module.exports = router 