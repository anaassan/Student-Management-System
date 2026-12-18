
import { Request, Response } from "express";
import { prisma } from "../config/prisma";

interface CreateStudentBody {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  gender?: string;
  dateOfBirth?: string;
  address?: string;
}

export const createStudent = async (
  req: Request<{}, {}, CreateStudentBody>,
  res: Response
) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      gender,
      dateOfBirth,
      address
    } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email) {
      return res.status(400).json({
        success: false,
        message: "First name, last name and email are required"
      });
    }

    // Validate date if provided
    let parsedDate: Date | undefined;

    if (dateOfBirth) {
      parsedDate = new Date(dateOfBirth);

      if (Number.isNaN(parsedDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: "Invalid date of birth"
        });
      }
    }

    // Create student in PostgreSQL
    const student = await prisma.student.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        gender,
        dateOfBirth: parsedDate,
        address
      }
    });

    return res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student
    });

  } catch (error: unknown) {
    // Handle duplicate email
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return res.status(409).json({
        success: false,
        message: "A student with this email already exists"
      });
    }

    console.error("Create student error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create student"
    });
  }
};
