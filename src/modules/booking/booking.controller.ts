import type { RequestHandler } from "express";
import sendResponse from "../../utils/sendResponse";
import { bookingService } from './booking.service';


const bookingEvent: RequestHandler = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            return sendResponse(res, {
                statusCode: 401,
                success: false,
                message: "Unauthorized",
            });
        }

        const result = await bookingService.bookingEvent(req.body, String(req.user.id));
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Tickets booked successfully",
            data: result,
        })
    } catch (error) {
        sendResponse(res, {
            statusCode: 400,
            success: false,
            message: error instanceof Error ? error.message : "Something went wrong",
            error:error,
        });
    }
}

export const bookingController ={
    bookingEvent
}


