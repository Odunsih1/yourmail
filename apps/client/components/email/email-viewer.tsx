import DOMPurify from "dompurify";
import { Email } from "@/hooks/useInbox";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface EmailViewerProps {
  email: Email | null;
}

export function EmailViewer({ email }: EmailViewerProps) {
  if (!email) {
    return (
      <div className="flex h-full items-center justify-center text-gray-500 dark:text-gray-400 p-8">
        <p>Select an email to read</p>
      </div>
    );
  }

  // Sanitize HTML content
  const sanitizedContent = DOMPurify.sanitize(email.body);

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white dark:bg-black">
      <div className="border-b border-gray-200 dark:border-gray-800 p-6">
        <h1 className="text-2xl font-bold mb-4">{email.subject}</h1>
        <div className="flex justify-between items-start">
          <div>
            <p className="font-medium">From: {email.from}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {new Date(email.receivedAt).toLocaleString()}
            </p>
          </div>
          <Button variant="outline" size="sm" aria-label="Download email">
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto p-6 prose dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: sanitizedContent }}
        tabIndex={0}
        aria-label="Email content"
      />
    </div>
  );
}
