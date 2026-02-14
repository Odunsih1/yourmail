import { useState, useEffect, useRef } from "react";
import { api } from "@/lib/api";

export interface Email {
  id: string;
  from: string;
  subject: string;
  body: string;
  receivedAt: string;
  isRead: boolean;
}

export function useInbox(emailAddress: string) {
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newEmailCount, setNewEmailCount] = useState(0);

  // Use a ref to store the previous email count to detect new emails
  const prevEmailCountRef = useRef(0);

  useEffect(() => {
    if (!emailAddress) return;

    const fetchEmails = async () => {
      try {
        // Replace with your actual API endpoint
        const response = await api.get(`/emails?address=${emailAddress}`);
        const data = response.data;

        setEmails(data);
        setError(null);

        if (data.length > prevEmailCountRef.current) {
          setNewEmailCount(data.length - prevEmailCountRef.current);
          prevEmailCountRef.current = data.length;
        } else {
          setNewEmailCount(0);
        }
      } catch (err) {
        console.error("Failed to fetch emails", err);
        setError("Failed to load emails. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    // Initial fetch
    fetchEmails();

    // Poll every 10 seconds
    const intervalId = setInterval(fetchEmails, 10000);

    return () => clearInterval(intervalId);
  }, [emailAddress]);

  return { emails, loading, error, newEmailCount };
}
