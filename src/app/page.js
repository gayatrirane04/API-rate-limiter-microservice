import { SignedIn, SignedOut } from '@clerk/nextjs';
import { redirect } from 'next/navigation';

export default function Home() {
  return (
    <>
      <SignedIn>
        {redirect('/dashboard')}
      </SignedIn>
      
      <SignedOut>
        <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold drop-shadow-lg">
              API Rate Limiter 🛡️
            </h1>
            <p className="mt-4 text-lg font-medium">
              Secure your APIs with advanced rate-limiting solutions.
            </p>
          </div>
          <div className="mt-10 flex gap-6">
            <a
              href="/sign-up"
              className="px-8 py-4 bg-blue-700 hover:bg-blue-800 text-white rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Sign Up
            </a>
            <a
              href="/sign-in"
              className="px-8 py-4 bg-gray-700 hover:bg-gray-800 text-white rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Sign In
            </a>
          </div>
        </main>
      </SignedOut>
    </>
  );
}