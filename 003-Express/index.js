import express from 'express'
import chalk from 'chalk'

const app = express();

// Mock database of products
const products = [
    { id: 1, product_name: "A", price: 65, category: "food"},
    { id: 2, product_name: "B", price: 100, category: "fashion"},
    { id: 3, product_name: "C", price: 300, category: "food"},
    { id: 4, product_name: "D", price: 50, category: "home"}
]

// endpoint
// health
app.get ("/health", (req, res) => {
    res.json ({status: "ok"})
})

// returns all the products
app.get ("/all", (req, res) => {
    res.json (products)
})

// get one product by id


app.listen( 3001, () => {
    console.log (chalk.green('server is running on http://localhost:3001'))
})