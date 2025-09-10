"use client";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  console.log('Clerk key:', process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
  
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl mb-4">Sign Up</h1>
        <SignUp routing="hash" />
      </div>
    </div>
  );
}