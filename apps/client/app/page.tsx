"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { Loader2, Mail } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateEmail = async () => {
    setLoading(true);
    setError(null);
    try {
      // For now, let's mock the generation since backend might not be ready
      // const response = await api.post("/email/generate");
      // const email = response.data.email;

      // Mock generation for frontend flow testing
      const randomId = Math.random().toString(36).substring(7);
      const email = `user-${randomId}@yourmail.com`;

      router.push(`/inbox/${encodeURIComponent(email)}`);
    } catch (err) {
      console.error("Failed to generate email", err);
      setError("Failed to generate email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center text-center">
      <div className="mb-8">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
          <Mail className="h-8 w-8 text-blue-600 dark:text-blue-300" />
        </div>
        <h1 className="mb-2 text-4xl font-bold tracking-tight sm:text-5xl">
          Secure Temporary Email
        </h1>
        <p className="mx-auto max-w-lg text-lg text-gray-600 dark:text-gray-400">
          Generate a disposable email address instantly. No registration
          required. Protect your privacy and avoid spam.
        </p>
      </div>

      <div className="flex flex-col items-center gap-4">
        <Button
          size="lg"
          onClick={handleGenerateEmail}
          disabled={loading}
          className="min-w-[200px]"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            "Generate Temp Email"
          )}
        </Button>
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
        <div className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h3 className="mb-2 font-semibold">Privacy First</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            We don't track you. Your emails are deleted automatically after the
            retention period.
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h3 className="mb-2 font-semibold">Instant Access</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Get your inbox immediately. No passwords to remember or forms to
            fill out.
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h3 className="mb-2 font-semibold">Spam Protection</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Use for sign-ups and verification codes to keep your real inbox
            clean.
          </p>
        </div>
      </div>
    </div>
  );
}
