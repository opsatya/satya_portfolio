import "server-only";
import { allowListedRepos } from "@/content/repos";
import { commitSnapshot, type CommitEntry } from "@/content/commit-snapshot";
import { isMeaningfulCommit, parseCommitMessage } from "./commits";

interface GitHubCommitResponse {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: {
      date: string;
    };
  };
}

export async function getRecentCommits(limit = 10): Promise<CommitEntry[]> {
  const token = process.env.GITHUB_TOKEN;
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "satyajeet-portfolio",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const repoPromises = allowListedRepos.map(async (r) => {
      try {
        const url = `https://api.github.com/repos/${r.owner}/${r.repo}/commits?per_page=20`;
        const res = await fetch(url, {
          headers,
          next: { revalidate: 3600 }, // ISR hourly
        });

        if (!res.ok) {
          // If rate-limited or error, return null so we can fallback
          return null;
        }

        const data: GitHubCommitResponse[] = await res.json();
        return data
          .filter((item) => isMeaningfulCommit(item.commit.message))
          .slice(0, 6)
          .map((item) => {
          const rawMessage = item.commit.message.split("\n")[0];
          const parsed = parseCommitMessage(rawMessage);
          return {
            project: r.name,
            repo: `${r.owner}/${r.repo}`,
            hash: item.sha.substring(0, 7),
            date: item.commit.author.date,
            message: rawMessage,
            url: item.html_url,
            type: parsed.type,
            scope: parsed.scope,
            cleanMessage: parsed.cleanMessage,
          } as CommitEntry;
          });
      } catch {
        return null;
      }
    });

    const results = await Promise.all(repoPromises);
    const validCommits = results
      .filter((r): r is CommitEntry[] => r !== null)
      .flat();

    // Too few public commits to be worth showing: fall back to the curated snapshot.
    if (validCommits.length < 4) {
      return commitSnapshot.slice(0, limit);
    }

    // Sort descending by date
    validCommits.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return validCommits.slice(0, limit);
  } catch {
    return commitSnapshot.slice(0, limit);
  }
}
