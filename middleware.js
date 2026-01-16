export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/:boardId/:boardName*", "/api/:path*"],
};
