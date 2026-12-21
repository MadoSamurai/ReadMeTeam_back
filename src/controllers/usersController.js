import {isValidObjectId} from "mongoose";
import { getAllUsers as getAllUsersService,
  getUserById as getUserByIdService,
 } from "../services/users.js";
import createError from "http-errors";


export const getMe = async (req, res) => {
  res.status(200).json(req.user);
};

export const getAllUsers = async (req, res, next) => {
try {
  const page = Number(req.query.page) || 1;
  const perPage = Number(req.query.perPage) || 3;

  if (
    !Number.isInteger(page) ||
    !Number.isInteger(perPage) ||
    page < 1 ||
    perPage < 1
  ) {
    throw createError(400, "Invalid query parameters. 'page' and 'perPage' must be positive integers.");
  }

  const result = await getAllUsersService({ page, perPage });
  res.status(200).json(result);
} catch (error) {
  next(error);
}
};

export const getUserById = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const page = Number(req.query.page) || 1;
    const perPage = Number(req.query.perPage) || 3;

    if (!isValidObjectId(userId)) {
      throw createError(400, "Invalid user ID.");
    }

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(perPage) ||
      page < 1 ||
      perPage < 1
    ) {
      throw createError(400, "Invalid query parameters. 'page' and 'perPage' must be positive integers.");
    }

    const result = await getUserByIdService({ userId, page, perPage });
    if (!result) {
      throw createError(404, "User not found.");
    }
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
