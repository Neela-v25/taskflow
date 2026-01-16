import User from "../../../../models/User";
import { connectToDB } from "../../../../lib/mongodb";
import bcrypt from "bcrypt";

export async function POST(req) {
  try {
    await connectToDB();
    const { name, email, password } = await req.json();
    const userExists = await User.findOne({ email });

    if (userExists) {
      return new Response("User already exists!", { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return new Response(user, { status: 201 });
  } catch (error) {
    console.log("Error in registering account: ", error);
  }
}
