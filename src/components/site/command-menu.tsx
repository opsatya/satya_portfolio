"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import {
  FileText,
  Mail,
  Moon,
  Sun,
  Laptop,
  FolderGit2,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand/social-icons";

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { setTheme } = useTheme();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false);
    command();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("satyajeet.singh12005@gmail.com");
    toast.success("Email copied to clipboard: satyajeet.singh12005@gmail.com");
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="hidden items-center gap-1.5 rounded border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground md:inline-flex"
        aria-label="Open command palette"
      >
        <span>Search</span>
        <kbd className="rounded bg-surface-subtle px-1.5 py-0.5 text-[10px] text-foreground border border-border">
          ⌘K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          
          <CommandGroup heading="Navigation">
            <CommandItem onSelect={() => runCommand(() => router.push("/"))}>
              <ArrowRight className="mr-2 size-4" />
              <span>Home</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push("/work"))}>
              <FolderGit2 className="mr-2 size-4" />
              <span>All Work & Projects</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push("/about"))}>
              <FileText className="mr-2 size-4" />
              <span>About & Experience</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push("/now"))}>
              <Laptop className="mr-2 size-4" />
              <span>Now (Live Activity)</span>
            </CommandItem>
          </CommandGroup>

          <CommandGroup heading="Featured Projects">
            <CommandItem onSelect={() => runCommand(() => router.push("/work/lektus"))}>
              <span className="font-mono text-xs text-muted-foreground mr-2">01</span>
              <span>Lektus (Enterprise SaaS)</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push("/work/xumo"))}>
              <span className="font-mono text-xs text-muted-foreground mr-2">02</span>
              <span>Xumo Fitness</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push("/work/localkart"))}>
              <span className="font-mono text-xs text-muted-foreground mr-2">03</span>
              <span>LocalKart</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push("/work/webvitels"))}>
              <span className="font-mono text-xs text-muted-foreground mr-2">04</span>
              <span>WebVitels</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push("/work/cinemasync"))}>
              <span className="font-mono text-xs text-muted-foreground mr-2">05</span>
              <span>CinemaSync</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push("/work/cancerian-capital"))}>
              <span className="font-mono text-xs text-muted-foreground mr-2">06</span>
              <span>Cancerian Capital</span>
            </CommandItem>
          </CommandGroup>

          <CommandGroup heading="Actions">
            <CommandItem onSelect={() => runCommand(copyEmail)}>
              <Mail className="mr-2 size-4" />
              <span>Copy Email Address</span>
            </CommandItem>
            <CommandItem
              onSelect={() =>
                runCommand(() => window.open("https://github.com/opsatya", "_blank"))
              }
            >
              <GitHubIcon className="mr-2 size-4" />
              <span>GitHub Profile</span>
              <ExternalLink className="ml-auto size-3 opacity-50" />
            </CommandItem>
            <CommandItem
              onSelect={() =>
                runCommand(() =>
                  window.open("https://www.linkedin.com/in/satyjeet-singh/", "_blank")
                )
              }
            >
              <LinkedInIcon className="mr-2 size-4" />
              <span>LinkedIn Profile</span>
              <ExternalLink className="ml-auto size-3 opacity-50" />
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push("/resume.pdf"))}>
              <FileText className="mr-2 size-4" />
              <span>View Resume (PDF)</span>
            </CommandItem>
          </CommandGroup>

          <CommandGroup heading="Theme">
            <CommandItem onSelect={() => runCommand(() => setTheme("light"))}>
              <Sun className="mr-2 size-4" />
              <span>Light Mode</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme("dark"))}>
              <Moon className="mr-2 size-4" />
              <span>Dark Mode</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme("system"))}>
              <Laptop className="mr-2 size-4" />
              <span>System Theme</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
