import dotenv from "dotenv";

dotenv.config();

export const env = {
   PORT: process.env.PORT || 8080,

   NODE_ENV: process.env.NODE_ENV,

   MONGODB_URI: process.env.MONGODB_URI as string,

   JWT_SECRET: process.env.JWT_SECRET as string,

   JWT_EXPIRES_IN:
      process.env.JWT_EXPIRES_IN || "7d",

   API_BASE_URL:
      process.env.API_BASE_URL as string,

   EMAIL_VERIFY_TOKEN_TTL_MINUTES:
      process.env.EMAIL_VERIFY_TOKEN_TTL_MINUTES,

   SMTP_HOST: process.env.SMTP_HOST,

   SMTP_PORT: Number(process.env.SMTP_PORT),

   SMTP_SECURE:
      process.env.SMTP_SECURE === "true",

   SMTP_USER: process.env.SMTP_USER,

   SMTP_PASS: process.env.SMTP_PASS,

   MAIL_FROM: process.env.MAIL_FROM
};