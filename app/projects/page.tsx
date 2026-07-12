"use client";

import { useEffect, useState } from "react";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
}

export default function ProjectsPage() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRepos() {
      try {
        const response = await fetch("https://api.github.com/users/rubberpirate/repos?per_page=100&sort=updated");
        if (!response.ok) throw new Error("Failed to fetch");
        const data: GitHubRepo[] = await response.json();
        
        // Filter out fork/archived repos if needed (Github API repos have fork property)
        // Since we want all user's projects, we map them
        const filtered = data
          .filter((repo: any) => !repo.fork && !repo.archived)
          .sort((a, b) => b.stargazers_count - a.stargazers_count); // Sort by popularity
        
        setRepos(filtered);
      } catch (error) {
        console.error("Error fetching repos:", error);
      } finally {
        setLoading(false);
      }
    }
    loadRepos();
  }, []);

  return (
    <main className="w-full min-h-screen bg-white dark:bg-black text-black dark:text-white font-sans transition-colors duration-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
            My <span className="text-outline">Projects</span>
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-[540px] mx-auto">
            A complete log of all my open-source codebases, security tools, and experimental hacks straight from GitHub.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-24">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black dark:border-white"></div>
          </div>
        ) : (
          /* Grid list matching design */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {repos.map((repo) => (
              <div
                key={repo.id}
                className="border-2 border-black dark:border-white bg-white dark:bg-black p-6 flex flex-col justify-between transition-all duration-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black group rounded-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-extrabold tracking-tight group-hover:text-white dark:group-hover:text-black">
                      {repo.name}
                    </h3>
                    
                    {/* Language Badge */}
                    {repo.language && (
                      <span className="text-xs font-bold px-2 py-1 border border-black dark:border-white bg-zinc-100 dark:bg-zinc-900 group-hover:bg-zinc-900 dark:group-hover:bg-zinc-100 text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors rounded-sm">
                        {repo.language}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-zinc-650 dark:text-zinc-400 group-hover:text-zinc-350 dark:group-hover:text-zinc-600 text-sm leading-relaxed mb-6 line-clamp-3">
                    {repo.description || "No description provided for this repository."}
                  </p>
                </div>

                {/* Card Footer: Stats & Link */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-zinc-800 group-hover:border-zinc-800 dark:group-hover:border-zinc-200 transition-colors">
                  <div className="flex items-center gap-4 text-sm font-semibold">
                    {/* Stars */}
                    <div className="flex items-center gap-1.5">
                      <img
                        src="/icons/star.svg"
                        alt="Stars"
                        className="w-4 h-4 invert dark:invert-0 group-hover:invert-0 dark:group-hover:invert"
                      />
                      <span>{repo.stargazers_count}</span>
                    </div>

                    {/* Forks */}
                    <div className="flex items-center gap-1.5">
                      <span className="text-zinc-400 group-hover:text-zinc-600">Forks:</span>
                      <span>{repo.forks_count}</span>
                    </div>
                  </div>

                  {/* Repository link */}
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-bold group/link"
                  >
                    <span>Code</span>
                    <img
                      src="/icons/up right.svg"
                      alt="External Link"
                      className="w-4 h-4 invert dark:invert-0 group-hover:invert-0 dark:group-hover:invert transition-transform group-hover/link:translate-x-[2px] group-hover/link:translate-y-[-2px]"
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
