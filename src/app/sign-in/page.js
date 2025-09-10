"use client";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  console.log('Clerk key:', process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
  
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl mb-4">Sign In</h1>
        <SignIn routing="hash" />
      </div>
    </div>
  );
}