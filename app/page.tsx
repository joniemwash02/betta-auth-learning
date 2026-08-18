import { signOutAction } from "@/action/auth";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Link from "next/link";

const Home = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if(!session) {
    return (

      <div className="flex flex-col items-center h-screen gap-4">
        <h1 className="text-4xl font-bold">John Solutions</h1>
        <div className="flex gap-4 mt-8">
          <Button>
            <Link href="/sign-up">Sign Up</Link>
          </Button>
          <Button>
            <Link href='/sign-in'>Sign In</Link>
          </Button>
        </div>
      </div>
    )
  }
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">John Solutions</h1>
      <div className="mt-8 text-center">
        <p>User ID: {session?.user.name}</p>
        <form action={signOutAction}>
          <Button type="submit" size="lg">
            {" "}
            Logout
          </Button>
        </form>
      </div>

      
    </div>
  );
};

export default Home;
