import { Router } from "express";
import authorize from "../middlewares/auth.middleware.js"; 
import { getUser, getUsers } from "../controllers/user.controller.js";


const userRouter = Router();

//GET /users -> get all users

userRouter.get('/', getUsers);

userRouter.get('/:id', authorize, getUser);

userRouter.post('/', (req, res) => ({title: 'CREATE new user'}));

userRouter.put('/:id', (req, res) => ({title: 'UPDATE user'}));

userRouter.delete('/:id', (req, res) => ({title: 'DELETE user'}));

export default userRouter;