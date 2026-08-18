import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { signUpAction } from "@/action/auth"
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function SignUpPage() {
    
const session = await auth.api.getSession({
    headers: await headers(),
  });
  if(!session){
     return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-lg border bg-white p-8 shadow-sm">
        
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold">
            Create an Account
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Enter your details to create your account.
          </p>
        </div>

        <form action={signUpAction} className="space-y-4">

          {/* Name */}
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-sm font-medium"
            >
              Name
            </label>

            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              required
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium"
            >
              Email
            </label>

            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium"
            >
              Password
            </label>

            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              minLength={8}
              required
            />
          </div>

          {/* Button */}
          <Button
            type="submit"
            className="w-full"
          >
            Sign Up
          </Button>

        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <a
            href="/sign-in"
            className="font-medium text-primary hover:underline"
          >
            Sign In
          </a>
        </p>

      </div>
    </main>
  )
  }
  redirect("/")

 
}