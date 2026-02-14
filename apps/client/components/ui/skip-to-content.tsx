import { cn } from "@/lib/utils";

export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className={cn(
        "sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 rounded-md bg-white px-4 py-2 text-black shadow-lg ring-2 ring-black dark:bg-gray-900 dark:text-white dark:ring-white"
      )}
    >
      Skip to main content
    </a>
  );
}
