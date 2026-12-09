export const config = {
  jwtSecret: process.env.JWT_SECRET ?? "dev-only-secret-change-me",
  isProd: process.env.NODE_ENV === "production",
  port: Number(process.env.PORT ?? 4000),
};