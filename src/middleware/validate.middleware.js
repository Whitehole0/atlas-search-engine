import { success } from "zod";

export const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        messaeg: "Validation failed",
      });
    }

    req.body = result.data;

    next();
  };
};
