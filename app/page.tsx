"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

// Butter-smooth count-up animation component using requestAnimationFrame
function CountUp({ value, duration = 1500 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) {
      setCount(end);
      return;
    }

    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Cubic ease-out
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easeOutCubic * (end - start) + start));

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(end); // Ensure exact final value
      }
    };

    requestAnimationFrame(updateCount);
  }, [value, duration]);

  return <span>{count.toLocaleString()}</span>;
}

export default function Home() {
  const [githubStats, setGithubStats] = useState({
    repos: "51",
    contributed: "92",
    stars: "51",
    commits: "761",
    followers: "31",
    loc: "1,213,708",
    locAdd: "1,412,997",
    locDel: "199,289"
  });

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("https://raw.githubusercontent.com/rubberpirate/RubberPirate/main/dark_mode.svg");
        if (!res.ok) return;
        const text = await res.text();
        
        const getValue = (id: string, fallback: string) => {
          const match = text.match(new RegExp(`id="${id}">([^<]+)`));
          return match ? match[1].trim() : fallback;
        };
        
        setGithubStats({
          repos: getValue("repo_data", "51"),
          contributed: getValue("contrib_data", "92"),
          stars: getValue("star_data", "51"),
          commits: getValue("commit_data", "761"),
          followers: getValue("follower_data", "31"),
          loc: getValue("loc_data", "1,213,708"),
          locAdd: getValue("loc_add", "1,412,997"),
          locDel: getValue("loc_del", "199,289")
        });
      } catch (e) {
        console.error("Failed to fetch github stats:", e);
      }
    }
    fetchStats();
  }, []);

  useEffect(() => {
    async function preloadGallery() {
      try {
        // Wait 1.5s to not block page loading
        await new Promise((resolve) => setTimeout(resolve, 1500));
        const response = await fetch("/api/gallery");
        if (!response.ok) return;
        const data = await response.json();
        const images = data.images || [];
        
        // Preload first 8 optimized images above-the-fold
        images.slice(0, 8).forEach((img: any) => {
          if (img.secure_url && img.secure_url.includes("/upload/")) {
            const optimizedUrl = img.secure_url.replace("/upload/", "/upload/f_auto,q_auto,w_800/");
            const link = document.createElement("link");
            link.rel = "preload";
            link.as = "image";
            link.href = optimizedUrl;
            document.head.appendChild(link);
          }
        });
      } catch (error) {
        console.error("Failed to preload gallery images:", error);
      }
    }
    preloadGallery();
  }, []);

  const parseNum = (val: string) => {
    return parseInt(val.replace(/,/g, "")) || 0;
  };

  const reposNum = parseNum(githubStats.repos);
  const commitsNum = parseNum(githubStats.commits);
  const locNum = parseNum(githubStats.loc);
  const locAddNum = parseNum(githubStats.locAdd);
  const locDelNum = parseNum(githubStats.locDel);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Yo! Thanks for the message. I'll get back to you as soon as I dock my ship!");
    setFormData({ name: "", email: "", website: "", message: "" });
  };

  const skills = [
    { name: "Git", iconClass: "devicon-git-plain" },
    { name: "JavaScript", iconClass: "devicon-javascript-plain" },
    { name: "TypeScript", iconClass: "devicon-typescript-plain" },
    { name: "Python", iconClass: "devicon-python-plain" },
    { name: "Rust", iconClass: "devicon-rust-original" },
    { name: "Go", iconClass: "devicon-go-original-wordmark" },
    { name: "C++", iconClass: "devicon-cplusplus-plain" },
    { name: "Linux", iconClass: "devicon-linux-plain" },
    { name: "Bash", iconClass: "devicon-bash-plain" },
    { name: "Docker", iconClass: "devicon-docker-plain" },
    { name: "AWS", iconClass: "devicon-amazonwebservices-plain-wordmark" },
    { name: "SQL", iconClass: "devicon-postgresql-plain" },
    { name: "React", iconClass: "devicon-react-original" },
    { name: "Next.js", iconClass: "devicon-nextjs-plain" },
    { name: "Arduino", iconClass: "devicon-arduino-plain" },
  ];

  const experiences = [
    {
      role: "Security Freelancer",
      company: "MVPFAST",
      location: "India · On-site",
      period: "Mar 2026 - Present",
      description: "We help founders and teams validate, design, and ship production ready MVPs fast. Web, mobile, and Web3 builds with security first architecture and execution.",
      iconSrc: "/icons/mvpfast.jpg",
    },
    {
      role: "SDE Security Intern",
      company: "Astra Security",
      location: "Bengaluru, Karnataka, India · On-site",
      period: "Dec 2025 - Mar 2026",
      description: "Worked on developing an Autonomous Pentesting Agent Framework 🐧, performing VAPT audits, and researching exploits.",
      iconSrc: "/icons/astra.jpg",
    },
    {
      role: "Board Member / Syndicate",
      company: "Satoshi Lab (Next Tech Lab)",
      location: "Amaravati, Andhra Pradesh, India",
      period: "Oct 2024 - Present",
      description: "The OG hackerhouse of srmap 🐧. Designing hardware pentesting implants, wireless devices, conducting community labs, and testing subjects for the next era of NTL-AP.",
      iconSrc: "/icons/ntl.jpg",
    },
    {
      role: "Founding Lead",
      company: "FOSS SRMAP",
      location: "SRM University, Andhra Pradesh",
      period: "Aug 2025 - Sep 2026",
      description: "Founded and led the FOSS SRMAP community, bringing students together to build open-source projects and conduct community gatherings.",
      iconSrc: "/icons/foss-srmap.png",
    },
  ];

  const projects = [
    {
      num: "01",
      title: "KyOS",
      description: "A lightweight, secure, and keyboard-driven customized operating system designed for speed, pentesting, and minimalism. Powered by Arch Linux, custom tiling window managers, and pre-configured tools.",
      image: "/images/kyos.png",
      github: "https://github.com/rubberpirate/KyOS",
    },
    {
      num: "02",
      title: "SpiritBox",
      description: "A custom-built IoT and hardware pentesting device designed for physical auditing. Features automated payloads, network snooping, and RF snooping all packed in a pocket deck.",
      image: "/images/spiritbox.png",
      github: "https://github.com/rubberpirate/SpiritBox",
    },
    {
      num: "03",
      title: "Igriz",
      description: "An AI-powered browser-based dApp builder that turns natural language prompts into fully deployable decentralized applications (dApps) on the Polkadot Hub EVM, featuring automated smart contract generation, audits, and deployments.",
      image: "/images/igriz.png",
      github: "https://github.com/lviffy/igriz",
    },
  ];

  const socials = [
    { iconSrc: "/icons/github.svg", alt: "GitHub", url: "https://github.com/rubberpirate" },
    { iconSrc: "/icons/linkedin.svg", alt: "LinkedIn", url: "https://linkedin.com/in/rahul-rajith" },
    { iconSrc: "/icons/Social icon-1.svg", alt: "Twitter", url: "https://twitter.com/rubberpirate0" },
    { iconSrc: "/icons/Social icon-3.svg", alt: "Discord", url: "https://discord.gg/Q5Zeg5Wx7d" },
  ];

  return (
    <main className="w-full bg-white dark:bg-black text-black dark:text-white font-sans selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-300">
      
      {/* HERO SECTION */}
      <section id="hero" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Hero text */}
          <div className="order-2 md:order-1 flex flex-col justify-center">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              Hello I'm <span className="block mt-1">Rahul Rajith.</span>
              <span className="block mt-1">
                Security <span className="text-outline font-extrabold">Engineer</span>
              </span>
              <span className="block mt-1">Based In India.</span>
            </h1>
            
            <p className="text-zinc-650 dark:text-zinc-400 text-base sm:text-lg max-w-[480px] mb-8 leading-relaxed">
              I'm a self-taught security researcher and B.Tech CSE student at SRM AP. 
              I focus on finding vulnerabilities, building custom security tools, and exploring system internals as the Rubber Pirate. Always hunting for bugs and new challenges!
            </p>
            
            {/* Social Icons & Git Stats Row */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 mt-6">
              {/* Social Icons */}
              <div className="flex items-center gap-4">
                {socials.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-black text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 flex items-center justify-center border border-black dark:border-white transition-all hover:scale-105 rounded-sm"
                  >
                    <img
                      src={social.iconSrc}
                      alt={social.alt}
                      className="w-5 h-5 invert dark:invert-0 transition-all duration-300"
                    />
                  </a>
                ))}
              </div>

              {/* Vertical Divider */}
              <div className="hidden sm:block h-12 w-[1.5px] bg-zinc-300 dark:bg-zinc-800"></div>

              {/* Lines of Code Stats Widget */}
              <div className="flex items-center gap-3 font-sans text-sm sm:text-base">
                <div className="w-10 h-10 border border-black dark:border-white flex items-center justify-center rounded-sm bg-zinc-50 dark:bg-zinc-950">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-black dark:text-white fill-none stroke-current stroke-[2.5]" xmlns="http://www.w3.org/2000/svg">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <div className="flex flex-col justify-center">
                  <div className="text-zinc-500 dark:text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                    Lines of Code
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-extrabold text-black dark:text-white">
                      <CountUp value={locNum} />
                    </span>
                    <span className="text-xs font-bold text-[#3fb950]">
                      +<CountUp value={locAddNum} />
                    </span>
                    <span className="text-xs font-bold text-[#f85149]">
                      -<CountUp value={locDelNum} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero illustration */}
          <div className="order-1 md:order-2 flex justify-center relative">
            <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center">
              <Image
                src="/images/luffy_developer.png"
                alt="Luffy hacking in Air Jordans"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Thick line under hero section matching mockup */}
        <div className="w-full border-b-2 border-black dark:border-white mt-20"></div>
      </section>

      {/* MY SKILLS SECTION */}
      <section id="skills" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white dark:bg-black transition-colors duration-300">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16">
          My <span className="text-outline">Skills</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 max-w-5xl mx-auto">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="border-2 border-black dark:border-white bg-white dark:bg-black flex flex-col items-center justify-center py-8 px-4 transition-all duration-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black group cursor-pointer rounded-sm"
            >
              <i className={`${skill.iconClass} text-4xl group-hover:text-white dark:group-hover:text-black transition-colors duration-300`}></i>
              <span className="font-extrabold text-base mt-4">{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* MY EXPERIENCE SECTION (Black background, white text) */}
      <section id="experience" className="bg-black text-white py-24 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* heading uses text-outline-white for always white stroke on black background */}
          <h2 className="text-4xl md:text-5xl font-extrabold text-center text-white mb-20">
            My <span className="text-outline-white text-white">Experience</span>
          </h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="border border-zinc-800 bg-zinc-950 p-6 sm:p-8 rounded-md flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-white transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-zinc-800 flex items-center justify-center shrink-0 mt-1 bg-white">
                    <img
                      src={exp.iconSrc}
                      alt={exp.role}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">
                      {exp.role} @ {exp.company}
                    </h3>
                    <p className="text-zinc-400 text-sm mb-3">
                      {exp.location}
                    </p>
                    <p className="text-zinc-400 dark:text-zinc-300 text-sm leading-relaxed max-w-[600px]">
                      {exp.description}
                    </p>
                  </div>
                </div>
                <div className="text-zinc-400 font-semibold text-sm shrink-0 md:text-right">
                  {exp.period}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 bg-white dark:bg-black transition-colors duration-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* About Me illustration with custom border frame */}
          <div className="flex justify-center">
            <div className="relative border-2 border-black dark:border-white p-4 bg-white dark:bg-black max-w-[380px] w-full aspect-square rounded-sm">
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src="/images/luffy_about.png"
                  alt="Luffy standing illustration"
                  fill
                  className="object-contain scale-110"
                />
              </div>
            </div>
          </div>

          {/* About Me content */}
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8">
              About <span className="text-outline">Me</span>
            </h2>
            <div className="text-zinc-650 dark:text-zinc-400 text-base sm:text-lg space-y-6 leading-relaxed">
              <p>
                Yo! I'm Rahul Rajith, widely known on the internet as the Rubber Pirate. I'm a B.Tech CSE student 
                at SRM University AP. My security journey started with simple 
                questions: how does this software work? Can we bypass its security? How do we secure it? 
                Since then, I've dived headfirst into penetration testing, hardware hacking, and reverse engineering.
              </p>
              <p>
                At Satoshi Lab (Next Tech Lab), I research on hardware pentesting devices and operating systems. 
                I also founded FOSS SRMAP on campus, where we conduct multiple gatherings with the students to build cool open-source 
                tech and share knowledge with everyone.
              </p>
              <p>
                When I'm not in front of a terminal, I'm watching anime, gaming, or hitting the gym.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MY PROJECTS SECTION (Black background, white text) */}
      <section id="projects" className="bg-black text-white py-24 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative mb-24">
            <h2 className="text-4xl md:text-5xl font-extrabold text-center text-white">
              My <span className="text-outline-white text-white">Projects</span>
            </h2>
            {/* Stats Block in top-right */}
            <div className="absolute top-0 right-0 hidden md:block text-zinc-400 font-mono text-sm text-right space-y-1">
              <div>Repos - <span className="text-white font-bold"><CountUp value={reposNum} /></span></div>
              <div>Commits - <span className="text-white font-bold"><CountUp value={commitsNum} /></span></div>
            </div>
            {/* Stats Block for mobile */}
            <div className="text-center md:hidden text-zinc-400 font-mono text-xs mt-4 space-y-1">
              <div>Repos - <span className="text-white font-bold"><CountUp value={reposNum} /></span></div>
              <div>Commits - <span className="text-white font-bold"><CountUp value={commitsNum} /></span></div>
            </div>
          </div>

          <div className="max-w-5xl mx-auto space-y-24">
            {projects.map((project, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  } items-center justify-between gap-12`}
                >
                  {/* Image side */}
                  <div className="w-full lg:w-[48%] flex justify-center">
                    <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-zinc-800 bg-zinc-950 group">
                      <Image
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Info side */}
                  <div className="w-full lg:w-[45%] flex flex-col justify-center">
                    <span className="text-5xl font-extrabold text-zinc-800 mb-2 block">
                      {project.num}
                    </span>
                    <h3 className="text-3xl font-extrabold text-white mb-4">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-base leading-relaxed mb-6">
                      {project.description}
                    </p>
                    <div>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 hover:underline text-sm font-bold text-white group"
                      >
                        <span>View Repository</span>
                        <img
                          src="/icons/up right.svg"
                          alt="External Link"
                          className="w-4 h-4 invert group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-transform"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 bg-white dark:bg-black transition-colors duration-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {/* Contact form on the left */}
          <div className="order-2 md:order-1">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="sr-only">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-black dark:border-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white bg-white dark:bg-black text-black dark:text-white placeholder-zinc-500 rounded-sm"
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-black dark:border-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white bg-white dark:bg-black text-black dark:text-white placeholder-zinc-500 rounded-sm"
                />
              </div>
              <div>
                <label htmlFor="website" className="sr-only">Your Website (If any)</label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  placeholder="Your Website (If any)"
                  value={formData.website}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-black dark:border-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white bg-white dark:bg-black text-black dark:text-white placeholder-zinc-500 rounded-sm"
                />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">How can I help?</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="How can I help?"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-black dark:border-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white bg-white dark:bg-black text-black dark:text-white placeholder-zinc-500 rounded-sm resize-none"
                ></textarea>
              </div>
              <div>
                <button
                  type="submit"
                  className="bg-black text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 px-6 py-4 font-bold text-base transition-colors border border-black dark:border-white rounded-[4px] w-full sm:w-auto"
                >
                  Get In Touch
                </button>
              </div>
            </form>
          </div>

          {/* Let's talk text on the right */}
          <div className="order-1 md:order-2 flex flex-col justify-center relative pr-4 md:pb-0 md:min-h-[250px] min-h-0">
            <div className="relative pr-24 md:pr-0">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight max-w-[70%] md:max-w-none">
                Let's talk for <span className="text-outline">Something special</span>
              </h2>
              {/* Mobile Psyduck Illustration next to the header on mobile viewports */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-50 h-50 md:hidden pointer-events-none z-10">
                <Image
                  src="/images/psyduck.png"
                  alt="Psyduck sticker"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <p className="text-zinc-650 dark:text-zinc-400 text-base sm:text-lg mb-8 leading-relaxed">
              Got a system to secure, an idea to brainstorm, or just want to have a talk? Drop a message, my inbox is always open!
            </p>
            <div className="space-y-2 mb-6 md:mb-0">
              <a
                href="mailto:rahulridhu21@gmail.com"
                className="block text-xl font-bold hover:underline"
              >
                rahulridhu21@gmail.com
              </a>
              <p className="text-zinc-650 dark:text-zinc-400 text-base font-medium">
                Discord: <span className="font-semibold text-black dark:text-white">rubberpirate</span>
              </p>
            </div>

            {/* Desktop Psyduck Illustration sticker standing on the footer black bar (hidden on mobile) */}
            <div className="hidden md:block absolute right-4 bottom-[-140px] w-85 h-85 pointer-events-none z-20">
              <Image
                src="/images/psyduck.png"
                alt="Psyduck sticker"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
