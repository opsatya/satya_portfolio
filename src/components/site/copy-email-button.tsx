"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function CopyEmailButton({
  email = "satyajeet.singh12005@gmail.com",
  variant = "secondary",
  size = "default",
  showIcon = true,
  className,
}: {
  email?: string;
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
  showIcon?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    toast.success(`Copied to clipboard: ${email}`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleCopy}
      className={className}
      aria-label="Copy email address"
    >
      {showIcon && (copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />)}
      <span>{copied ? "Copied" : "Copy email"}</span>
    </Button>
  );
}
