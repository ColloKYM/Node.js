import database from "../Db/database.js";
const users = database.users
const payments = database.payments
const orders = database.orders

//get all payments
export const getAllPayments = (req, res) => {
    return res.status(200).json(payments)
}

//get one payment
export const getOnePayment = (req, res) => {
    const { id } = req.params
    const payment = payments.find((p) => p.id === Number(id))

    if (!payment) {
        return res.status(400).json({ error: "Payment not found" })
    }

    return res.status(200).json(payment)
}

//add a new payment
export const addPayment = (req, res) => {
    const { order_id, amount, payment_method, transaction_reference, status, paid_at } = req.body
    if (!order_id || !amount || !payment_method || !transaction_reference || !status || !paid_at) {
        return res.status(400).json({ error: "all fields are required" })
    }
    const newPayment = {
        id: payments.length + 1,
        order_id,
        payment_method,
        transaction_reference,
        status,
        paid_at
    }
    payments.push(newPayment)

    return res.status(400).json({
        message: "Payment was added successfully",
        newPayment
    })
}

//update a payment
export const updatePayment = (req, res) => {
    const { id } = req.params
    const payment = payments.find((p) => p.id === Number(id))

    if(!payment){
        return res.status(400).json({ error: "Payment not found"})
    }

  
}