import { auth } from "@/auth";
export default async function headerToken() {
  const session = await auth();
  console.log(session?.user?.token);
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${session?.user?.payload?.token}`,// flexible based on api design
  };
}
