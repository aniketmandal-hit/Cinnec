import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(50),
  username: z.string().trim().min(3, 'Username must be at least 3 characters').max(30),
  email: z.email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const loginSchema = z.object({
  email: z.email('Please enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

export const addReviewSchema = z.object({
  mediaId: z.union([z.string(), z.number()]).transform(String),
  mediaTitle: z.string().trim().min(1, 'Media title is required'),
  posterPath: z.string().optional(),
  rating: z.coerce
    .number({ invalid_type_error: 'Rating must be a number' })
    .min(1, 'Rating must be at least 1')
    .max(5, 'Rating cannot exceed 5'),
  comment: z.string().trim().max(500, 'Comment cannot exceed 500 characters').optional(),
});