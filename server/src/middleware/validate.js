import { z } from 'zod';

export function validateBody(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: 'Validation failed.',
        errors: parsed.error.issues.map((i) => ({
          field: i.path.join('.'),
          message: i.message,
        })),
      });
    }
    req.validatedBody = parsed.data;
    next();
  };
}

export const adminLoginSchema = z.object({
  identifier: z.string().trim().min(2, 'Staff ID or email is required'),
  password: z.string().min(6, 'Password is required'),
  academicWing: z.string().trim().optional(),
});

export const studentLoginSchema = z.object({
  studentId: z.string().trim().min(2, 'Student ID is required'),
  password: z.string().min(4, 'Password is required'),
});

export const contactSchema = z.object({
  senderName: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().min(8).max(20),
  inquiryType: z.string().trim().min(2).max(80),
  standardOfInterest: z.string().trim().max(40).optional(),
  preferredResponseMode: z.enum(['Email', 'Phone']).optional(),
  subject: z.string().trim().min(2).max(160),
  message: z.string().trim().min(5).max(2000),
});

export const statusUpdateSchema = z.object({
  status: z.enum(['Submitted', 'Under Review', 'Approved', 'Rejected', 'Completed']),
  adminRemarks: z.string().trim().max(1000).optional(),
});
