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

        const result = await bookingService.bookingEvent(req.body, req.user.id);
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
const getAllBookingEvent: RequestHandler = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return sendResponse(res, {
                statusCode: 401,
                success: false,
                message: "Unauthorized",
            });
        }

        const result = await bookingService.getAllBookingEvent(userId);
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Bookings retrieved successfully",
            data: result,
        })
    } catch (error) {
        sendResponse(res, {
            statusCode: 400,
            success: false,
            message: error instanceof Error ? error.message : "Bookings not retrieved",
            error:error,
        });
    }
}

export const bookingController ={
    bookingEvent,
    getAllBookingEvent
}


