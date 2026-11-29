import { Router } from "express";
import { USER_ROLE } from "../../types";
import authMiddleware from "../../middleware/auth.middleware";
import { bookingController } from "./booking.controller";


const bookingRouter = Router()

bookingRouter.post('/', authMiddleware(USER_ROLE.organizer, USER_ROLE.attendee), bookingController.bookingEvent)

export default bookingRouter;