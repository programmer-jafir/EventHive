import { Router } from "express";
import { eventController } from "./event.controller";
import authMiddleware from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types";


const eventRouter = Router()

eventRouter.post('/', authMiddleware(USER_ROLE.organizer), eventController.createEvent)
eventRouter.get('/:id', eventController.getSingleEvent)
eventRouter.get('/', eventController.getAllEvent)
eventRouter.patch('/:id',authMiddleware(USER_ROLE.organizer), eventController.updateEvent)
eventRouter.delete('/:id', authMiddleware(USER_ROLE.organizer), eventController.deletSingleEvent)
export default eventRouter;