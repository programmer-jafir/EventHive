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
const getSingleEvent: RequestHandler = async (req, res, next) => {
    try {

        const {id} =req.params;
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

export const eventController={
    createEvent,
    getSingleEvent,
    getAllEvent
}