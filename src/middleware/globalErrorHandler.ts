import type { NextFunction, Request, Response } from "express";

 const globalErrorHandler = (err: any,req:Request,res:Response,next: NextFunction) =>{
  // console.error(err.stack);

  // res.status(500).json({
  //   success: false,
  //   message: err.message || "Internal Server Error"
  // })
  const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Something went wrong",
        error: {
            statusCode,
            name: err.name
        }
    });
}

export default globalErrorHandler