import express from 'express'
import { getAllUsers, getUserProfile, getUsersByRole, addUser }  from '../Controller/userController.js'
const route = express.Router();

//create the endpoints
route.get("/all-users", getAllUsers)
route.get("/:id", getUserProfile)
route.get("/role/:role", getUsersByRole)
route.post("/add-user", addUser)

export default route