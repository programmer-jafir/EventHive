import type { RequestHandler } from "express";
import sendResponse from "../../utils/sendResponse";
import { AppError } from "../../utils/AppError";
import { bookingService } from './booking.service';


const bookingEvent: RequestHandler = async (req, res, next) => {
    try {
         const userId = req.user?.id;
        const result = await bookingService.bookingEvent(req.body, userId);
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

const cancleBookingEvent: RequestHandler = async (req, res, next) => {
    try {
        const userId = req.user?.id as string;
        const { id } = req.params;
        const result = await bookingService.cancleBookingEvent(id as string, userId);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Booking cancelled successfully",
            data: result,
        })
    } catch (error) {
        sendResponse(res, {
            statusCode: res.statusCode,
            success: false,
            message: error instanceof Error ? error.message : "Bookings not retrieved",
            error:error,
        });
    }
}
export const bookingController ={
    bookingEvent,
    getAllBookingEvent,
    cancleBookingEvent
}


