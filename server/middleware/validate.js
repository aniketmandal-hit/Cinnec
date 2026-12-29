export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    // Grab the first clean human-readable error message from Zod
    const firstError = result.error.issues[0]?.message || 'Invalid input';
    return res.status(400).json({
      success: false,
      message: firstError,
    });
  }

  // Replace req.body with the cleaned/trimmed/validated data from Zod
  req.body = result.data;
  next();
};