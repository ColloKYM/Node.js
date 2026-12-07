import database from "../Db/database.js";
const orders = database.orders
const users = database.users
const products = database.products
const orderItems = database.order_items


//get all the orders + order items
export const getAllOrders = (req, res) => {
    let items = [];
    orders.forEach(order => {
    
    })
}


//get orders from a specific customer + the items


//get a single order + items