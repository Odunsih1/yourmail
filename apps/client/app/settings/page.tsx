"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";

export default function SettingsPage() {
  const [retention, setRetention] = useState("30_days");
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would make an API call or save to local storage
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="bg-white dark:bg-black rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Email Retention</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
          Choose how long your temporary emails should be kept before automatic
          deletion.
        </p>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-2">
            <label
              htmlFor="retention"
              className="block text-sm font-medium text-gray-700 dark:text-gray-200"
            >
              Retention Period
            </label>
            <div className="relative">
              <select
                id="retention"
                value={retention}
                onChange={(e) => setRetention(e.target.value)}
                className="block w-full rounded-md border border-gray-300 bg-white dark:bg-gray-900 py-2 px-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:text-sm dark:border-gray-700 dark:text-white"
              >
                <option value="30_days">30 Days</option>
                <option value="90_days">90 Days</option>
                <option value="1_year">1 Year</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex items-center gap-4">
            <Button type="submit">
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </Button>
            {isSaved && (
              <span
                className="text-green-600 dark:text-green-400 text-sm font-medium"
                role="status"
                aria-live="polite"
              >
                Settings saved successfully!
              </span>
            )}
          </div>
        </form>
      </div>

      <div className="mt-8 bg-white dark:bg-black rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Gmail Integration</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
          Connect your Gmail account to export important emails.
        </p>
        <Button variant="outline" disabled>
          Connect Gmail (Coming Soon)
        </Button>
      </div>
    </div>
  );
}
