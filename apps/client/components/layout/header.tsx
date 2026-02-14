import Link from "next/link";
import { Mail } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-black">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md p-1"
        >
          <Mail className="h-6 w-6" aria-hidden="true" />
          <span>yourmail</span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-6">
            <li>
              <Link
                href="/"
                className="hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md px-2 py-1"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard"
                className="hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md px-2 py-1"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href="/settings"
                className="hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md px-2 py-1"
              >
                Settings
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
