import Link from "next/link";
import { Code2, MoveLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 text-center">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mb-12">
        <div className="w-7 h-7 bg-gray-900 rounded-md flex items-center justify-center">
          <Code2 className="w-4 h-4 text-white" />
        </div>
        <span className="font-semibold text-gray-900 text-sm">SnippetVault</span>
      </Link>

      {/* 404 */}
      <p className="text-8xl font-bold text-orange-500 leading-none mb-4">404</p>
      <h1 className="text-xl font-semibold text-gray-900 mb-2">Page not found</h1>
      <p className="text-sm text-gray-500 max-w-xs mb-8">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
      </p>

      <Link href="/">
        <Button
          size="sm"
          className="bg-orange-500 hover:bg-orange-600 text-white gap-2"
        >
          <MoveLeft className="w-4 h-4" />
          Back to home
        </Button>
      </Link>
    </div>
  );
}