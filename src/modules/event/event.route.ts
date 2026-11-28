import { Router } from "express";
import { eventController } from "./event.controller";
import authMiddleware from "../../middleware/auth.middleware";


const eventRouter = Router()

eventRouter.post('/', authMiddleware, eventController.createEvent)
eventRouter.get('/:id', eventController.getSingleEvent)
eventRouter.get('/', eventController.getAllEvent)
eventRouter.put('/:id',authMiddleware, eventController.updateEvent)
export default eventRouter;