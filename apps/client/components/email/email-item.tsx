import { Email } from "@/hooks/useInbox";
import { cn } from "@/lib/utils";

interface EmailItemProps {
  email: Email;
  isSelected: boolean;
  onSelect: (email: Email) => void;
}

export function EmailItem({ email, isSelected, onSelect }: EmailItemProps) {
  return (
    <button
      onClick={() => onSelect(email)}
      aria-selected={isSelected}
      className={cn(
        "w-full text-left p-4 border-b border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500",
        isSelected && "bg-blue-50 dark:bg-blue-900/20"
      )}
    >
      <div className="flex justify-between items-baseline mb-1">
        <span className="font-semibold text-sm truncate max-w-[70%]">
          {email.from}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {new Date(email.receivedAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
      <div className="font-medium text-sm mb-1 truncate">{email.subject}</div>
      <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
        {email.body.substring(0, 100)}...
      </div>
    </button>
  );
}
