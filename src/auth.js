import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { loginService } from "./service/auth.service";
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    //if we have third-party we can use it here
    Credentials({
      name: "credentials",
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => { //credentials get from auth.action.js that use signIn
        try {
          const user = await loginService(credentials);
          console.log("this is user in auth :", user);
          return user;
        } catch (error) {
          console.error("Internal Auth Error:", error);
          return null;
        }
      },
    }),
  ],
  secret: process.env.BETTER_AUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  // after login it will come to jwt and session part or callbacks section
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.user = user;
      }
      console.log("this is token :", token);
      return token;
    },// at first token is {} and it got the value from user , this impl part is flexible based on api design
    session: async ({ session, token }) => {
      if (token && token.user) {
        session.user = token.user;
      }
      console.log("this is session : ", session);
      return session;
    },// assign token to session and return to auth from NextAuth
  },
});
