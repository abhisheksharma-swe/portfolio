"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Spinner } from "@/src/components/ui/spinner";
import { Trash2, Mail, MailOpen } from "lucide-react";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  phone?: string;
  status: string;
  createdAt: string;
}

export default function MessagesPage() {
  const { status } = useSession();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/auth/signin");
    }
  }, [status]);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await fetch("/api/contact-messages");
      const data = await res.json();
      setMessages(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return;

    try {
      const res = await fetch("/api/contact-messages", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (res.ok) {
        await fetchMessages();
        if (selectedMessage?.id === id) {
          setSelectedMessage(null);
        }
      }
    } catch (error) {
      console.error("Failed to delete message:", error);
    }
  };

  const handleMarkAsRead = async (message: ContactMessage) => {
    if (message.status === "read") return;

    try {
      const res = await fetch("/api/contact-messages", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: message.id, status: "read" }),
      });

      if (res.ok) {
        await fetchMessages();
      }
    } catch (error) {
      console.error("Failed to update message:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner />
      </div>
    );
  }

  const unreadCount = messages.filter((m) => m.status === "unread").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Messages</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          View and manage contact messages
          {unreadCount > 0 && (
            <span className="ml-2 inline-block px-2 py-1 text-xs font-semibold bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded">
              {unreadCount} unread
            </span>
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="space-y-2 h-96 overflow-y-auto border-r border-slate-200 dark:border-slate-800 pr-4">
            {messages.length === 0 ? (
              <p className="text-slate-600 dark:text-slate-400 text-center py-8">
                No messages yet
              </p>
            ) : (
              messages.map((message) => (
                <button
                  key={message.id}
                  onClick={() => {
                    setSelectedMessage(message);
                    handleMarkAsRead(message);
                  }}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedMessage?.id === message.id
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                      : message.status === "unread"
                        ? "bg-blue-50 dark:bg-blue-950 hover:bg-blue-100 dark:hover:bg-blue-900"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{message.name}</p>
                      <p className="text-sm truncate opacity-75">
                        {message.subject}
                      </p>
                    </div>
                    {message.status === "unread" && (
                      <div className="w-2 h-2 mt-1.5 rounded-full bg-current" />
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          {selectedMessage ? (
            <Card className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {selectedMessage.subject}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 mt-1">
                    From: <span className="font-medium">{selectedMessage.name}</span>
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    Email: <span className="font-medium">{selectedMessage.email}</span>
                  </p>
                  {selectedMessage.phone && (
                    <p className="text-slate-600 dark:text-slate-400">
                      Phone:{" "}
                      <span className="font-medium">{selectedMessage.phone}</span>
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleDelete(selectedMessage.id)}
                    className="bg-red-600 hover:bg-red-700 text-white p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  {new Date(selectedMessage.createdAt).toLocaleString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-4 space-y-2">
                  <p className="text-slate-900 dark:text-white whitespace-pre-wrap">
                    {selectedMessage.message}
                  </p>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium"
                >
                  <Mail className="w-4 h-4" />
                  Reply
                </a>
              </div>
            </Card>
          ) : (
            <Card className="p-8 text-center">
              <MailOpen className="w-16 h-16 mx-auto text-slate-400 mb-4" />
              <p className="text-slate-600 dark:text-slate-400">
                Select a message to view details
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
