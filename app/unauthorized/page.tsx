import Link from "next/link";

export default function Unauthorized() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">403</h1>

      <p>You don't have permission to access this page.</p>

      <Link href="/" className="text-blue-500 underline">
        Back to Home
      </Link>
    </div>
  );
}