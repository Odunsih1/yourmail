"use client";

import { useState, use } from "react";
import { useInbox, Email } from "@/hooks/useInbox";
import { EmailList } from "@/components/email/email-list";
import { EmailViewer } from "@/components/email/email-viewer";
import { Button } from "@/components/ui/button";
import { Copy, RefreshCw, AlertCircle } from "lucide-react";

export default function InboxPage({
  params,
}: {
  params: Promise<{ email: string }>;
}) {
  // Use `use` to unwrap the params promise
  const resolvedParams = use(params);
  const emailAddress = decodeURIComponent(resolvedParams.email);
  const { emails, loading, error, newEmailCount } = useInbox(emailAddress);
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null);

  const selectedEmail = emails.find((e) => e.id === selectedEmailId) || null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    // Could add toast notification here
  };

  const handleSelectEmail = (email: Email) => {
    setSelectedEmailId(email.id);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-6 flex items-center justify-between bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-4">
          <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Your temporary email:
          </div>
          <div className="flex items-center gap-2">
            <code className="bg-white dark:bg-black px-2 py-1 rounded border border-gray-200 dark:border-gray-700 font-mono text-sm">
              {emailAddress}
            </code>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {newEmailCount > 0 && (
            <span
              className="text-sm text-green-600 dark:text-green-400 font-medium animate-pulse"
              role="status"
            >
              {newEmailCount} new email(s)
            </span>
          )}
          <div className="text-xs text-gray-500">Auto-refreshing every 10s</div>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-md flex items-center gap-2">
          <AlertCircle className="h-4 w-4" />
          <p>{error}</p>
        </div>
      )}

      <div className="flex-1 flex border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden bg-white dark:bg-black shadow-sm">
        <div className="w-1/3 min-w-[300px] border-r border-gray-200 dark:border-gray-800">
          {loading && emails.length === 0 ? (
            <div className="flex justify-center items-center h-full text-gray-500">
              <RefreshCw className="h-5 w-5 animate-spin mr-2" />
              Loading inbox...
            </div>
          ) : (
            <EmailList
              emails={emails}
              selectedEmailId={selectedEmailId}
              onSelectEmail={handleSelectEmail}
            />
          )}
        </div>
        <div className="flex-1">
          <EmailViewer email={selectedEmail} />
        </div>
      </div>
    </div>
  );
}
