import express from 'express'
import chalk from 'chalk'
import { error } from 'node:console';

const app = express();
//middleware
app.use(express.json())// this is an express inbuit method for reading json data from front-end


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
app.get ("/products/:id", (req, res) => {
    // const id = req.params.id => also correct depends on your choice
   const { id } = req.params
  
   const product = products.find((p) => p.id === Number (id) )
   if(!product){
    return res.status(404).json({error: "Project not found"})
   }
   res.json(product)
})

//filter products by category
app.get("/products", (req, res) => {
    const { category } = req.query;

    const filteredProducts = products.filter((p) => p.category === category)
    if(filteredProducts.length === 0){
        return res.status(404).json({ error: "no products in this category"})
    }
    res.json(filteredProducts)
})
// CRUD
/*
* C => CREATE
* R => READ (FETCHNG)
* U => UPDATE
* D => DELETE
*/
// post end => add a product to the json
app.post("/add-product", (req, res) => {
    //product_name, price, category
    const { product_name, price, category } = req.body
    //input validation
    if(!product_name || !price || !category){
        return res.status(400).json({error: "All fields are required"})
    }
    const newProduct = {
        id: products.length + 1,
        product_name,
        price,
        category
    }
    console.log(newProduct)
    products.push(newProduct)

    res.status(201).json(products)
})

//update endpoint => to update a product
app.put("/products/:id", (req, res) => {
    const { id } = req.params
    //add some input validation

    const product = products.find((p) => p.id === Number(id))
    //try to edit some more fields eg price and category

    const { product_name } = req.body

    product.product_name = product_name;

    res.json(products)
})

//delete endpoint
app.delete("/delete/:id", (req, res) => {
    const { id } = req.params
    const productIndex = products.findIndex((p) => p.id === Number(id)) //returns index of that element

    const newProducts = products.slice(product, -1);

    res.json(newProducts)
})


app.listen( 3001, () => {
    console.log (chalk.green('server is running on http://localhost:3001'))
})