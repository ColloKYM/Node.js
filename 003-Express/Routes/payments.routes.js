import express from 'express'
import { getAllPayments, getOnePayment, addPayment } from '../Controller/paymentController.js'

const route = express.Router()

//endpoint routes
route.get("/all-payments", getAllPayments)
route.get("/:id", getOnePayment)
route.post("/add-payment", addPayment)


export default route