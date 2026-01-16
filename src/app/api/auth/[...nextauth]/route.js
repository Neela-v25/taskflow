import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectToDB } from "../../../../../lib/mongodb";
import bcrypt from "bcrypt";
import User from "../../../../../models/User";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      crendentials: {},
      async authorize(credentials) {
        const { email, password } = credentials;
        await connectToDB();
        const user = await User.findOne({ email });
        if (!user) {
          throw new Error("User not found");
        }
        const checkPassword = await bcrypt.compare(password, user.password);
        if (!checkPassword) {
          throw new Error("Invalid credentials");
        }
        return {
          id: user._id,
          email: user.email,
          name: user.name,
        };
      },
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET,

  pages: {
    signIn: "/",
  },

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
      }
      return token;
    },

    async session({ session, token }) {
      session.user.id = token.id;
      session.user.name = token.name;
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
