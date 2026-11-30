import type { RequestHandler } from "express";
import sendResponse from "../../utils/sendResponse";
import { eventService } from "./event.service";
import { userInfo } from "node:os";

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
const getSingleEvent: RequestHandler = async (req, res, next) => {
    try {

        const { id } = req.params;
        const result = await eventService.getSingleEvent(id as string)
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Events retrieved successfully",
            data: result.rows[0],
        })
    } catch (error) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: "Events not retrieved",
            error: error,
        })
    }
}
const getAllEvent: RequestHandler = async (req, res, next) => {
    try {
        const result = await eventService.getAllEvent()
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Events retrieved all successfully",
            data: result,
        })
    } catch (error) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: "Events all not retrieved",
            error: error,
        })
    }
}
const updateEvent: RequestHandler = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            return sendResponse(res, {
                statusCode: 401,
                success: false,
                message: "Unauthorized",
            });
        }

        const { id } = req.params;
        const result = await eventService.updateEvent(
            req.body,
            id as string,
            String(req.user.id),
        );

        if (!result.rows[0]) {
            return sendResponse(res, {
                statusCode: 403,
                success: false,
                message: "You are not allowed to update this event",
            });
        }

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Event updated successfully",
            data: result.rows[0],
        })
    } catch (error) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: "Event not updated ",
            error: error,
        })
    }
}

export const eventController = {
    createEvent,
    getSingleEvent,
    getAllEvent,
    updateEvent
}