import type { RequestHandler } from "express";
import sendResponse from "../../utils/sendResponse";
import { eventService } from "./event.service";

const createEvent: RequestHandler = async (req, res, next) => {
    try {
        if (!req.user) {
            throw new Error("Unauthorized")
        }
        const result = await eventService.createEvent(req.body, (req.user.id as string))
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Event created successfully",
            data: result,
        })
    } catch (error) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: "Event not created",
            error: error,
        })
    }
}

export const eventController={
    createEvent
}