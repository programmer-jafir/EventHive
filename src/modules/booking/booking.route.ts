import { Router } from "express";
import { USER_ROLE } from "../../types";
import authMiddleware from "../../middleware/auth.middleware";
import { bookingController } from "./booking.controller";


const bookingRouter = Router()

bookingRouter.post('/', authMiddleware(USER_ROLE.organizer, USER_ROLE.attendee), bookingController.bookingEvent)
bookingRouter.get('/', authMiddleware(USER_ROLE.organizer, USER_ROLE.attendee), bookingController.getAllBookingEvent)
bookingRouter.patch('/:id/cancel', authMiddleware(USER_ROLE.organizer, USER_ROLE.attendee), bookingController.cancleBookingEvent)

export default bookingRouter;