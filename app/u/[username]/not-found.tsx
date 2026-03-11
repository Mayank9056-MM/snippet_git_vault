import Link from "next/link";
import { Code2, UserX } from "lucide-react";

export default function UserNotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 rounded-2xl bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto mb-5">
          <UserX className="w-7 h-7 text-gray-400" />
        </div>
        <h1 className="text-xl font-bold text-gray-900 mb-2">Profile not found</h1>
        <p className="text-sm text-gray-500 mb-6 leading-relaxed">
          This user doesn&apos;t exist or their profile is private.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600
            text-white text-sm font-semibold transition-colors shadow-sm shadow-orange-200"
        >
          <Code2 className="w-4 h-4" />
          Go to SnippetVault
        </Link>
      </div>
    </div>
  );
}