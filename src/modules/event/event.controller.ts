import type { RequestHandler } from "express";
import sendResponse from "../../utils/sendResponse";
import { AppError } from "../../utils/AppError";
import { eventService } from "./event.service";

const createEvent: RequestHandler = async (req, res, next) => {
    try {
        if (!req.user) {
            throw new AppError("Unauthorized", 401);
        }
        const result = await eventService.createEvent(req.body, (req.user.id as string))
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Event created successfully",
            data: result,
        })
    } catch (error) {
        if (error instanceof AppError) {
            return sendResponse(res, {
                statusCode: error.statusCode,
                success: false,
                message: error.message,
            });
        }
        return next(error);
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
            data: result,
        })
    } catch (error) {
        if (error instanceof AppError) {
            return sendResponse(res, {
                statusCode: error.statusCode,
                success: false,
                message: error.message,
            });
        }
        return next(error);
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
        if (error instanceof AppError) {
            return sendResponse(res, {
                statusCode: error.statusCode,
                success: false,
                message: error.message,
            });
        }
        return next(error);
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
        if (error instanceof AppError) {
            return sendResponse(res, {
                statusCode: error.statusCode,
                success: false,
                message: error.message,
            });
        }
        return next(error);
    }
}

const deletSingleEvent: RequestHandler = async (req, res, next) => {
    try {
        if (!req.user?.id) {
            return sendResponse(res, {
                statusCode: 401,
                success: false,
                message: "Unauthorized",
            });
        }
        await eventService.deletSingleEvent(req.params.id as string, req.user.id as string);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Event deleted successfully",
            data: null,
        });
    } catch (error) {
        if (error instanceof AppError) {
            return sendResponse(res, {
                statusCode: error.statusCode,
                success: false,
                message: error.message,
            });
        }
        next(error);
    }
}

export const eventController = {
    createEvent,
    getSingleEvent,
    getAllEvent,
    updateEvent,
    deletSingleEvent
}