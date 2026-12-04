import express from 'express'
import chalk from 'chalk'
import productRoutes from './Routes/products.routes.js';

const app = express();
//middleware
app.use(express.json())// this is an express inbuit method for reading json data from front-end

app.use("/products", productRoutes)

// endpoint
// health
app.get ("/health", (req, res) => {
    res.json ({status: "ok"})
})

app.listen( 3001, () => {
    console.log (chalk.green('server is running on http://localhost:3001'))
})