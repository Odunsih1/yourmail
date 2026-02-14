import { Email } from "@/hooks/useInbox";
import { EmailItem } from "./email-item";

interface EmailListProps {
  emails: Email[];
  selectedEmailId: string | null;
  onSelectEmail: (email: Email) => void;
}

export function EmailList({ emails, selectedEmailId, onSelectEmail }: EmailListProps) {
  if (emails.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500 dark:text-gray-400">
        <p>No emails yet. Waiting for incoming messages...</p>
      </div>
    );
  }

  return (
    <div 
      className="flex flex-col divide-y divide-gray-200 dark:divide-gray-800 border-r border-gray-200 dark:border-gray-800 h-full overflow-y-auto"
      role="list"
      aria-label="Email list"
    >
      {emails.map((email) => (
        <div key={email.id} role="listitem">
            <EmailItem
            email={email}
            isSelected={email.id === selectedEmailId}
            onSelect={onSelectEmail}
            />
        </div>
      ))}
    </div>
  );
}
