

import CustomAPIError from '../errors/custom-api.js';
import { StatusCodes } from 'http-status-codes';

export const errorHandlerMiddleware = (err, req, res, next) => {
  if (err instanceof CustomAPIError) {
    return res.status(err.statusCode || StatusCodes.BAD_REQUEST).json({
      msg: err.message,
    });
  }

  console.error(err);
  return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    msg: 'Something went wrong, please try again later.',
  });
};

