import dotenv from "dotenv";
dotenv.config();

if (!process.env.PORT) {
  throw new Error("PORT is not defined in the environment variables!");
}

if (!process.env.MONGO_URL) {
  throw new Error("MONGO_URL is not defined in the environment variables!");
}

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in the environment variables!");
}

if (!process.env.CLOUDINARY_CLOUDE_NAME) {
  throw new Error(
    "CLOUDINARY_CLOUDE_NAME is not defined in the environment variables!",
  );
}

if (!process.env.CLOUDINARY_API_KEY) {
  throw new Error(
    "CLOUDINARY_API_KEY is not defined in the environment variables!",
  );
}

if (!process.env.CLOUDINARY_API_SECRET) {
  throw new Error(
    "CLOUDINARY_API_SECRET is not defined in the environment variables!",
  );
}

if (!process.env.BREVO_API_KEY) {
  throw new Error("BREVO_API_KEY is not defined in the environment variables!");
}

if (!process.env.BREVO_SENDER_EMAIL) {
  throw new Error(
    "BREVO_SENDER_EMAIL is not defined in the environment variables!",
  );
}

if (!process.env.BREVO_SENDER_NAME) {
  throw new Error(
    "BREVO_SENDER_NAME is not defined in the environment variables!",
  );
}

if (!process.env.FRONTEND_URL) {
  throw new Error("FRONTEND_URL is not defined in the environment variables!");
}

export const config = {
  port: process.env.PORT,
  mongoUrl: process.env.MONGO_URL,
  jwtSecret: process.env.JWT_SECRET,
  nodeEnv: process.env.NODE_ENV,
  cloudinaryCloudeName: process.env.CLOUDINARY_CLOUDE_NAME,
  cloudinaryApiKey: process.env.CLOUDINARY_API_KEY,
  cloudinarySecret: process.env.CLOUDINARY_API_SECRET,
  brevoApiKey: process.env.BREVO_API_KEY,
  brevoSenderEmail: process.env.BREVO_SENDER_EMAIL,
  brevoSenderName: process.env.BREVO_SENDER_NAME,
  frontendUrl: process.env.FRONTEND_URL,
};
