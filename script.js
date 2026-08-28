/* ============================================================
   D_SNEHA — Cybersecurity Portfolio
   Centralized content data — edit these arrays to update the site
   ============================================================ */
'use strict';

const DATA = {

  labs: [
    { name: "SQL Injection Basics", platform: "PortSwigger", category: "Web Security", difficulty: "Beginner", status: "Completed", date: "2024-08-20", tools: ["SQL Injection","Authentication","Burp Suite"], writeupId: "sqli-login-panel" },
    { name: "Stored XSS Fundamentals", platform: "PortSwigger", category: "Web Security", difficulty: "Beginner", status: "Completed", date: "2024-08-15", tools: ["XSS","Payload Crafting"], writeupId: "stored-xss-feedback" },
    { name: "Linux PrivEsc: Basic", platform: "TryHackMe", category: "Linux", difficulty: "Intermediate", status: "Completed", date: "2024-08-05", tools: ["Linux","sudo misconfig","Enumeration"], writeupId: "privesc-linux-thm" },
    { name: "Nmap Fundamentals", platform: "TryHackMe", category: "Networking", difficulty: "Beginner", status: "Completed", date: "2024-07-22", tools: ["Nmap","Port Scanning"], writeupId: null },
    { name: "IDOR: User Profiles", platform: "PortSwigger", category: "Web Security", difficulty: "Intermediate", status: "Completed", date: "2024-08-10", tools: ["IDOR","Burp Suite"], writeupId: "idor-profile-access" },
    { name: "OverTheWire: Bandit", platform: "OverTheWire", category: "Linux", difficulty: "Beginner", status: "In Progress", date: "—", tools: ["Linux","Shell"], writeupId: null },
    { name: "Web Fundamentals", platform: "picoCTF", category: "Web Security", difficulty: "Beginner", status: "Completed", date: "2024-06-18", tools: ["HTTP","DevTools"], writeupId: null },
    { name: "Active Recon Techniques", platform: "TryHackMe", category: "Reconnaissance", difficulty: "Intermediate", status: "Upcoming", date: "—", tools: ["Recon","OSINT"], writeupId: null },
    { name: "Password Attacks", platform: "Hack The Box", category: "Web Security", difficulty: "Intermediate", status: "Upcoming", date: "—", tools: ["Hydra","Wordlists"], writeupId: null },
  ],

  writeups: [
    { id: "sqli-login-panel", title: "Blind SQL Injection — Exploiting Login Panel", vuln: "SQLi", category: "Web", difficulty: "Intermediate", platform: "PortSwigger Academy", date: "2024-08-20", desc: "Identified and exploited a blind SQL injection vulnerability in a login form using time-based techniques.", tags: ["SQLi","Authentication","Burp Suite"] },
    { id: "stored-xss-feedback", title: "Stored XSS in User Feedback Module", vuln: "XSS", category: "Web", difficulty: "Beginner", platform: "PortSwigger Academy", date: "2024-08-15", desc: "Discovered a stored XSS vulnerability in a feedback form and executed a proof-of-concept payload.", tags: ["XSS","Stored","Payloads"] },
    { id: "idor-profile-access", title: "IDOR in User Profile Access", vuln: "IDOR", category: "Web", difficulty: "Intermediate", platform: "PortSwigger Academy", date: "2024-08-10", desc: "Exploited an Insecure Direct Object Reference to access other users' profile data.", tags: ["IDOR","Access Control"] },
    { id: "privesc-linux-thm", title: "Privilege Escalation on Linux", vuln: "Misconfiguration", category: "Linux", difficulty: "Intermediate", platform: "TryHackMe", date: "2024-08-05", desc: "Gained root access on a vulnerable machine by exploiting a misconfigured sudo permission.", tags: ["Linux","PrivEsc","sudo"] },
    { id: "recon-subdomains", title: "Subdomain Enumeration Methodology", vuln: "Recon", category: "Recon", difficulty: "Beginner", platform: "Personal Lab", date: "2024-07-28", desc: "A documented methodology for passive and active subdomain enumeration ahead of a web assessment.", tags: ["Recon","Subdomains","Automation"] },
    { id: "csrf-settings", title: "CSRF on Account Settings Form", vuln: "CSRF", category: "Web", difficulty: "Beginner", platform: "PortSwigger Academy", date: "2024-07-14", desc: "Bypassed missing CSRF protections to forge a request that changed account settings.", tags: ["CSRF","Web"] },
  ],

  writeupDetail: {
    id: "sqli-login-panel",
    sections: [
      { n:"01", h:"TARGET / LAB", t:"PortSwigger Web Security Academy — SQL injection labs, login bypass scenario." },
      { n:"02", h:"OBJECTIVE", t:"Bypass authentication and retrieve additional application data through an unsanitized login parameter." },
      { n:"03", h:"RECONNAISSANCE", t:"Reviewed the login request in Burp Suite, noting the username and password parameters were passed directly into a backend query." },
      { n:"04", h:"DISCOVERY", t:"Injecting a single quote into the username field returned a database error, indicating unsanitized input reaching the SQL query." },
      { n:"05", h:"VULNERABILITY", t:"Classified as a blind SQL injection vulnerability in the authentication query, exploitable via boolean and time-based techniques." },
      { n:"06", h:"EXPLOITATION", t:"Crafted a payload to always evaluate the WHERE clause as true, bypassing the password check entirely.", code: "administrator'--" },
      { n:"07", h:"IMPACT", t:"Full authentication bypass, allowing login as any user including administrative accounts." },
      { n:"08", h:"REMEDIATION", t:"Use parameterized queries or prepared statements for all database access, and apply least-privilege database accounts." },
      { n:"09", h:"LESSONS LEARNED", t:"Even simple login forms warrant careful input testing — a single unescaped character exposed a critical flaw." },
    ]
  },

  bountyStats: [
    { label: "Programs Tested", value: 12 },
    { label: "Reports Submitted", value: 8 },
    { label: "Valid Findings", value: 4 },
    { label: "Informational", value: 2 },
    { label: "Duplicates", value: 2 },
  ],

  bountyTable: [
    { program: "Private Program A", vuln: "Reflected XSS", severity: "Medium", status: "Resolved", date: "2024-07-02" },
    { program: "Private Program B", vuln: "IDOR", severity: "Low", status: "Triaged", date: "2024-07-18" },
    { program: "Open Program C", vuln: "Missing Rate Limit", severity: "Informational", status: "Accepted", date: "2024-08-01" },
    { program: "Private Program D", vuln: "CSRF", severity: "Low", status: "Duplicate", date: "2024-08-09" },
    { program: "Open Program E", vuln: "Subdomain Takeover (Candidate)", severity: "N/A", status: "Submitted", date: "2024-08-22" },
  ],

  projects: [
    { name: "ReconX", icon: "◎", desc: "Automated reconnaissance tool for subdomain enumeration, port scanning and tech-stack detection on authorized targets.", stack: ["Python","Recon","Automation"], status: "Active", github: "https://github.com/", demo: null },
    { name: "VulnRadar", icon: "◈", desc: "A web vulnerability scanner and learning tool that detects common misconfigurations and generates a readable report.", stack: ["Python","Web Security"], status: "Active", github: "https://github.com/", demo: null },
    { name: "HTTP Analyzer", icon: "▦", desc: "Analyzes HTTP headers, cookies, TLS/SSL info and security configuration of a target for quick triage.", stack: ["Python","Security","HTTP"], status: "Active", github: "https://github.com/", demo: null },
    { name: "PayloadBox CLI", icon: "▣", desc: "A command-line reference tool for organizing and testing common web security payloads during lab practice.", stack: ["Python","CLI"], status: "In Progress", github: "https://github.com/", demo: null },
    { name: "LogSentry", icon: "▤", desc: "Lightweight log-parsing script that flags suspicious authentication patterns from sample access logs.", stack: ["Python","Automation"], status: "In Progress", github: "https://github.com/", demo: null },
    { name: "SecureHeaders Checker", icon: "▧", desc: "Browser-based tool that audits a site's response headers against security best practices.", stack: ["JavaScript","Web"], status: "Planned", github: "https://github.com/", demo: null },
  ],

  roadmap: [
    { name: "Foundations", status: "done", topics: ["Computers & OS basics","How the internet works","CIA triad"], skills: ["Fundamentals","Terminology"], labs: ["Intro to Cyber Security — TryHackMe"], resources: ["TryHackMe: Pre Security path"] },
    { name: "Linux", status: "done", topics: ["Filesystem & permissions","Shell scripting basics","Users & processes"], skills: ["Bash","CLI navigation"], labs: ["OverTheWire: Bandit","Linux Fundamentals — TryHackMe"], resources: ["Linux Journey"] },
    { name: "Networking", status: "done", topics: ["TCP/IP model","DNS & HTTP","Nmap basics"], skills: ["Packet analysis","Port scanning"], labs: ["Nmap Fundamentals — TryHackMe"], resources: ["Professor Messer Network+"] },
    { name: "Web Fundamentals", status: "done", topics: ["HTML/CSS/JS basics","HTTP requests & responses","Cookies & sessions"], skills: ["DevTools usage","Reading requests"], labs: ["Web Fundamentals — picoCTF"], resources: ["MDN Web Docs"] },
    { name: "Programming", status: "done", topics: ["Python fundamentals","Scripting for automation","Working with APIs"], skills: ["Python","Requests library"], labs: ["Personal automation scripts"], resources: ["Automate the Boring Stuff"] },
    { name: "Web Security", status: "progress", topics: ["OWASP Top 10","XSS, SQLi, CSRF","Authentication flaws"], skills: ["Vulnerability identification","Burp Suite basics"], labs: ["PortSwigger Web Security Academy"], resources: ["PortSwigger Academy"] },
    { name: "Reconnaissance", status: "progress", topics: ["Passive vs active recon","Subdomain enumeration","OSINT techniques"], skills: ["amass / subfinder","Google dorking"], labs: ["Personal recon methodology writeup"], resources: ["OSINT Framework"] },
    { name: "Burp Suite", status: "progress", topics: ["Proxying traffic","Repeater & Intruder","Extensions"], skills: ["Manual testing workflow"], labs: ["PortSwigger labs"], resources: ["PortSwigger Burp documentation"] },
    { name: "Bug Bounty", status: "upcoming", topics: ["Scope & rules of engagement","Report writing","Triage process"], skills: ["Responsible disclosure"], labs: ["Public bounty programs"], resources: ["HackerOne Hacktivity"] },
    { name: "Advanced Web Security", status: "upcoming", topics: ["SSRF & deserialization","Race conditions","Business logic flaws"], skills: ["Advanced exploitation"], labs: ["TBD"], resources: ["TBD"] },
    { name: "Security Research", status: "upcoming", topics: ["CVE analysis","Tool development","Publishing findings"], skills: ["Research methodology"], labs: ["TBD"], resources: ["TBD"] },
  ],

  knowledge: {
    "Web Security": [
      { topic: "Cross-Site Scripting (XSS)", def: "Injection of malicious scripts into content served to other users.", how: "Occurs when untrusted input is rendered in a page without proper encoding, letting attacker-supplied script execute in a victim's browser.", detect: "Reflected input in responses, missing output encoding, presence of user-controlled data in HTML/JS contexts.", examples: ["Reflected XSS via search parameter","Stored XSS via comment field","DOM XSS via unsanitized innerHTML"], prevention: ["Context-aware output encoding","Content Security Policy","Avoid unsafe DOM sinks"], subtopics: ["Reflected XSS","Stored XSS","DOM XSS"] },
      { topic: "SQL Injection", def: "Manipulation of a SQL query through unsanitized input.", how: "Unvalidated input is concatenated directly into a query, letting an attacker alter query logic.", detect: "Database errors from special characters, unexpected query behavior, time delays from boolean/time-based payloads.", examples: ["Login bypass via ' OR '1'='1","UNION-based data extraction"], prevention: ["Parameterized queries","ORMs with safe defaults","Least-privilege DB accounts"], subtopics: [] },
      { topic: "CSRF", def: "Tricking an authenticated user's browser into submitting an unwanted request.", how: "Relies on the browser automatically attaching session cookies to cross-site requests.", detect: "Missing anti-CSRF tokens, state-changing GET requests, absent SameSite cookie attributes.", examples: ["Forged form auto-submitting on a malicious page"], prevention: ["Anti-CSRF tokens","SameSite cookies","Re-authentication for sensitive actions"], subtopics: [] },
      { topic: "SSRF", def: "Forcing a server to make requests to unintended destinations.", how: "Occurs when user input controls a URL fetched server-side, allowing access to internal services.", detect: "Parameters that accept URLs or hostnames used for server-side requests.", examples: ["Fetching cloud metadata endpoint via a vulnerable URL parameter"], prevention: ["Allow-list destinations","Disable unnecessary protocols","Network segmentation"], subtopics: [] },
      { topic: "IDOR", def: "Direct access to objects based on user-supplied identifiers without authorization checks.", how: "An endpoint trusts an ID parameter without verifying the requester owns that resource.", detect: "Sequential or guessable IDs, inconsistent authorization checks across endpoints.", examples: ["Changing a user_id parameter to view another account's data"], prevention: ["Server-side ownership checks","Indirect object references","Consistent authorization middleware"], subtopics: [] },
      { topic: "Authentication", def: "Verifying the identity of a user or system.", how: "Involves credentials, tokens, or multi-factor mechanisms validated by the server.", detect: "Weak password policies, missing lockouts, predictable tokens.", examples: ["Brute-forcing a login form without rate limiting"], prevention: ["MFA","Rate limiting","Secure session management"], subtopics: [] },
      { topic: "Authorization", def: "Determining what an authenticated user is permitted to do.", how: "Enforced via role or attribute checks on each protected action.", detect: "Privilege escalation between roles, missing function-level access control.", examples: ["Standard user accessing an admin-only endpoint"], prevention: ["Centralized access control","Deny-by-default policies"], subtopics: [] },
      { topic: "File Upload Vulnerabilities", def: "Flaws in handling user-uploaded files.", how: "Insufficient validation of file type, content or storage location allows malicious files to be executed.", detect: "Missing content-type validation, uploads stored in web-accessible directories.", examples: ["Uploading a script disguised as an image"], prevention: ["Strict type validation","Store outside webroot","Re-encode/re-process uploads"], subtopics: [] },
    ],
    "Networking": [
      { topic: "TCP/IP Fundamentals", def: "The layered model underlying most network communication.", how: "Data is broken into packets, addressed, routed, and reassembled across layers.", detect: "N/A — foundational concept.", examples: ["Three-way TCP handshake"], prevention: [], subtopics: [] },
      { topic: "DNS", def: "The system that resolves domain names to IP addresses.", how: "Recursive resolvers query authoritative servers to resolve records.", detect: "DNS misconfigurations, dangling records.", examples: ["Subdomain takeover via unclaimed DNS record"], prevention: ["Regular DNS audits","Remove stale records"], subtopics: [] },
    ],
    "Linux": [
      { topic: "File Permissions", def: "Controls that govern read/write/execute access to files.", how: "Permission bits and ownership determine who can act on a file.", detect: "World-writable files, SUID binaries.", examples: ["Exploiting a misconfigured SUID binary for privilege escalation"], prevention: ["Principle of least privilege","Regular permission audits"], subtopics: [] },
    ],
    "Cryptography": [
      { topic: "Hashing vs Encryption", def: "Hashing is one-way; encryption is reversible with a key.", how: "Hashes verify integrity; encryption protects confidentiality.", detect: "Use of weak/broken algorithms like MD5 for passwords.", examples: ["Cracking unsalted MD5 password hashes"], prevention: ["Use bcrypt/argon2 for passwords","Use vetted encryption libraries"], subtopics: [] },
    ],
    "Reconnaissance": [
      { topic: "Passive Recon", def: "Gathering information without directly interacting with the target.", how: "Uses public sources — WHOIS, certificate transparency logs, search engines.", detect: "N/A — defensive teams monitor for exposure instead.", examples: ["Finding subdomains via certificate transparency logs"], prevention: ["Minimize public exposure","Monitor for leaked assets"], subtopics: [] },
    ],
    "Bug Bounty": [
      { topic: "Scope & Rules of Engagement", def: "The boundaries a program defines for authorized testing.", how: "Programs publish in-scope assets and disallowed testing types.", detect: "N/A", examples: ["Testing only listed subdomains, avoiding DoS-style testing"], prevention: [], subtopics: [] },
    ],
    "Security Tools": [
      { topic: "Burp Suite", def: "An intercepting proxy and toolkit for web application testing.", how: "Routes browser traffic through a proxy for inspection and manipulation.", detect: "N/A", examples: ["Using Repeater to replay and modify a request"], prevention: [], subtopics: [] },
    ],
  },

  ctfs: [
    { name: "picoCTF 2024", platform: "picoCTF", date: "2024-03", rank: "—", score: "1200", solved: 8, categories: ["Web","Forensics","Crypto"], writeup: null },
    { name: "TryHackMe Advent of Cyber", platform: "TryHackMe", date: "2023-12", rank: "—", score: "—", solved: 15, categories: ["Web","OSINT","Forensics"], writeup: null },
    { name: "HTB University CTF", platform: "Hack The Box", date: "2024-05", rank: "—", score: "800", solved: 4, categories: ["Web","Pwn"], writeup: null },
  ],
  ctfCategoryStats: [
    { label: "Web", value: 14 },
    { label: "Crypto", value: 4 },
    { label: "Forensics", value: 6 },
    { label: "Reverse Eng.", value: 2 },
    { label: "Pwn", value: 3 },
    { label: "OSINT", value: 5 },
  ],

  resources: {
    "Learning Platforms": [
      { name: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", desc: "Free, hands-on web security labs." },
      { name: "TryHackMe", url: "https://tryhackme.com/", desc: "Guided cybersecurity learning paths." },
      { name: "Hack The Box", url: "https://www.hackthebox.com/", desc: "Practical penetration testing labs." },
      { name: "OverTheWire", url: "https://overthewire.org/wargames/", desc: "Classic wargames for Linux & security basics." },
    ],
    "Documentation": [
      { name: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", desc: "The standard awareness document for web app risks." },
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/", desc: "Reference for web technologies." },
    ],
    "Cheat Sheets": [
      { name: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/", desc: "Concise, practical security guidance." },
      { name: "HackTricks", url: "https://book.hacktricks.xyz/", desc: "Pentesting techniques and tricks." },
    ],
    "Security Tools": [
      { name: "Burp Suite", url: "https://portswigger.net/burp", desc: "Web application testing toolkit." },
      { name: "Nmap", url: "https://nmap.org/", desc: "Network discovery and security auditing." },
    ],
    "YouTube Channels": [
      { name: "STÖK", url: "https://www.youtube.com/@STOKfredrik", desc: "Bug bounty and hacker culture content." },
      { name: "NahamSec", url: "https://www.youtube.com/@NahamSec", desc: "Bug bounty tutorials and live hacking." },
    ],
  },

  achievements: [
    { date: "2024-08", title: "Completed PortSwigger Academy: SQL Injection track", desc: "Finished all labs in the SQL injection learning path.", featured: true },
    { date: "2024-07", title: "First valid bug bounty report accepted", desc: "Reported a CSRF issue that was triaged and accepted by a program.", featured: true },
    { date: "2024-06", title: "Completed TryHackMe Pre Security path", desc: "Built a foundation in networking, Linux and web basics." },
    { date: "2024-05", title: "Participated in first CTF", desc: "Solved introductory web and forensics challenges." },
    { date: "2024-03", title: "Started documenting learning journey publicly", desc: "Began publishing labs and writeups as part of this portfolio." },
  ],
};

/* ============================================================
   Navigation
   ============================================================ */
const views = document.querySelectorAll('[data-view]');
const navLinks = document.querySelectorAll('.nav-link');

function showView(id){
  views.forEach(v => v.classList.toggle('is-active', v.id === id));
  navLinks.forEach(l => l.classList.toggle('is-active', l.dataset.target === id));
  document.querySelectorAll('main')[0].scrollTo?.({ top: 0 });
  window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
  closeSidebar();
}

document.querySelectorAll('[data-target]').forEach(el => {
  el.addEventListener('click', (e) => {
    const target = el.dataset.target;
    if (target) { e.preventDefault(); showView(target); }
  });
});

/* Mobile sidebar */
const sidebar = document.getElementById('sidebar');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const overlay = document.getElementById('sidebarOverlay');

function openSidebar(){
  sidebar.classList.add('is-open');
  overlay.classList.add('is-open');
  hamburgerBtn.classList.add('is-open');
  hamburgerBtn.setAttribute('aria-expanded', 'true');
}
function closeSidebar(){
  sidebar.classList.remove('is-open');
  overlay.classList.remove('is-open');
  hamburgerBtn.classList.remove('is-open');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
}
hamburgerBtn.addEventListener('click', () => {
  sidebar.classList.contains('is-open') ? closeSidebar() : openSidebar();
});
overlay.addEventListener('click', closeSidebar);

/* ============================================================
   Terminal boot lines — staggered reveal
   ============================================================ */
document.querySelectorAll('[data-boot]').forEach((line, i) => {
  line.style.opacity = 0;
  setTimeout(() => {
    line.style.transition = 'opacity .3s ease';
    line.style.opacity = 1;
  }, 200 + i * 260);
});

/* ============================================================
   Animated stat counters
   ============================================================ */
function animateCount(el, target, duration = 1000){
  const start = performance.now();
  function tick(now){
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(eased * target);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const el = entry.target;
      animateCount(el, parseInt(el.dataset.count, 10));
      statObserver.unobserve(el);
    }
  });
}, { threshold: .4 });
document.querySelectorAll('.stat-num').forEach(el => statObserver.observe(el));

/* ============================================================
   Helpers
   ============================================================ */
function el(tag, cls, html){
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}
function statusClass(status){
  const s = (status || '').toLowerCase();
  if (s.includes('complet') || s === 'done' || s === 'resolved' || s === 'accepted') return 'done';
  if (s.includes('progress')) return 'progress';
  return 'upcoming';
}
function statusIcon(status){
  const c = statusClass(status);
  return c === 'done' ? '✓' : c === 'progress' ? '◐' : '○';
}

/* ============================================================
   HOME — featured lists
   ============================================================ */
function renderHomeFeatured(){
  const wWrap = document.getElementById('homeWriteups');
  DATA.writeups.slice(0, 4).forEach(w => {
    const item = el('div', 'mini-item');
    item.innerHTML = `
      <div class="mini-item-main">
        <p class="mini-item-title"><a href="#" data-writeup="${w.id}">${w.title}</a></p>
        <p class="mini-item-desc">${w.desc}</p>
      </div>
      <div class="mini-item-meta">
        <span class="badge badge-accent">${w.vuln}</span>
        <span class="mini-date">${w.date}</span>
      </div>`;
    wWrap.appendChild(item);
  });

  const pWrap = document.getElementById('homeProjects');
  DATA.projects.slice(0, 3).forEach(p => {
    const item = el('div', 'mini-item');
    item.innerHTML = `
      <div class="mini-item-main">
        <p class="mini-item-title">${p.name}</p>
        <p class="mini-item-desc">${p.desc}</p>
      </div>
      <div class="mini-item-meta">
        ${p.stack.slice(0,2).map(t => `<span class="badge">${t}</span>`).join('')}
      </div>`;
    pWrap.appendChild(item);
  });

  wWrap.addEventListener('click', (e) => {
    const link = e.target.closest('[data-writeup]');
    if (link){ e.preventDefault(); showView('writeups'); openWriteup(link.dataset.writeup); }
  });
}

/* ============================================================
   ROADMAP
   ============================================================ */
function renderRoadmap(){
  const list = document.getElementById('roadmapList');
  DATA.roadmap.forEach((stage, i) => {
    const li = el('li');
    const node = el('button', `roadmap-node status-${stage.status}`);
    node.type = 'button';
    node.innerHTML = `
      <span>${stage.name}</span>
      <span class="rm-status ${stage.status}">${statusIcon(stage.status)} ${
        stage.status === 'done' ? 'COMPLETED' : stage.status === 'progress' ? 'IN PROGRESS' : 'UPCOMING'
      }</span>`;
    node.addEventListener('click', () => openRoadmapDetail(stage));
    li.appendChild(node);
    list.appendChild(li);
    if (i < DATA.roadmap.length - 1){
      list.appendChild(el('div', 'roadmap-connector'));
    }
  });
}

function openRoadmapDetail(stage){
  document.getElementById('roadmapDetail').hidden = false;
  const body = document.getElementById('roadmapDetailBody');
  body.innerHTML = `
    <div class="card-meta-row" style="margin-bottom:.6rem;">
      <span class="rm-status ${stage.status}">${statusIcon(stage.status)} ${
        stage.status === 'done' ? 'COMPLETED' : stage.status === 'progress' ? 'IN PROGRESS' : 'UPCOMING'
      }</span>
    </div>
    <h2 class="section-h" style="font-size:1.3rem;">${stage.name}</h2>
    <div class="rd-topics">
      <div><h4>TOPICS</h4><ul>${stage.topics.map(t => `<li>${t}</li>`).join('')}</ul></div>
      <div><h4>SKILLS</h4><ul>${stage.skills.map(t => `<li>${t}</li>`).join('')}</ul></div>
      <div><h4>LABS</h4><ul>${stage.labs.map(t => `<li>${t}</li>`).join('')}</ul></div>
      <div><h4>RESOURCES</h4><ul>${stage.resources.map(t => `<li>${t}</li>`).join('')}</ul></div>
    </div>`;
  body.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
document.getElementById('closeRoadmapDetail').addEventListener('click', () => {
  document.getElementById('roadmapDetail').hidden = true;
});

/* ============================================================
   CYBER LABS — filters
   ============================================================ */
function uniq(arr){ return [...new Set(arr)]; }

function renderLabsFilters(){
  const platforms = uniq(DATA.labs.map(l => l.platform));
  const categories = uniq(DATA.labs.map(l => l.category));
  const difficulties = uniq(DATA.labs.map(l => l.difficulty));
  const statuses = uniq(DATA.labs.map(l => l.status));

  const fill = (sel, values) => values.forEach(v => {
    const o = el('option'); o.value = v; o.textContent = v; sel.appendChild(o);
  });
  fill(document.getElementById('labPlatform'), platforms);
  fill(document.getElementById('labCategory'), categories);
  fill(document.getElementById('labDifficulty'), difficulties);
  fill(document.getElementById('labStatus'), statuses);

  ['labPlatform','labCategory','labDifficulty','labStatus'].forEach(id => {
    document.getElementById(id).addEventListener('change', renderLabsGrid);
  });
}

function renderLabsGrid(){
  const platform = document.getElementById('labPlatform').value;
  const category = document.getElementById('labCategory').value;
  const difficulty = document.getElementById('labDifficulty').value;
  const status = document.getElementById('labStatus').value;

  const grid = document.getElementById('labsGrid');
  grid.innerHTML = '';

  const filtered = DATA.labs.filter(l =>
    (platform === 'all' || l.platform === platform) &&
    (category === 'all' || l.category === category) &&
    (difficulty === 'all' || l.difficulty === difficulty) &&
    (status === 'all' || l.status === status)
  );

  if (!filtered.length){
    grid.appendChild(el('p', 'body-text', 'No labs match the selected filters.'));
    return;
  }

  filtered.forEach(l => {
    const card = el('div', 'card');
    card.innerHTML = `
      <h3 class="card-title">${l.name}</h3>
      <div class="card-badges">
        <span class="badge badge-accent">${l.platform.toUpperCase()}</span>
        <span class="badge">${l.category.toUpperCase()}</span>
        <span class="badge">${l.difficulty.toUpperCase()}</span>
      </div>
      <div class="status-line ${statusClass(l.status)}">${statusIcon(l.status)} ${l.status.toUpperCase()}</div>
      <p class="card-desc">Concepts: ${l.tools.join(', ')}</p>
      <div class="card-foot">
        <span class="mini-date">${l.date}</span>
        ${l.writeupId ? `<button class="card-link" data-open-writeup="${l.writeupId}">VIEW WRITEUP</button>` : ''}
      </div>`;
    grid.appendChild(card);
  });

  grid.querySelectorAll('[data-open-writeup]').forEach(btn => {
    btn.addEventListener('click', () => { showView('writeups'); openWriteup(btn.dataset.openWriteup); });
  });
}

/* ============================================================
   WRITEUPS
   ============================================================ */
function renderWriteupCategories(){
  const cats = ['ALL', ...uniq(DATA.writeups.map(w => w.category.toUpperCase())), 'BUG BOUNTY'];
  const wrap = document.getElementById('writeupCategories');
  cats.forEach((c, i) => {
    const chip = el('button', 'chip' + (i === 0 ? ' is-active' : ''), c);
    chip.type = 'button';
    chip.dataset.cat = c;
    chip.addEventListener('click', () => {
      wrap.querySelectorAll('.chip').forEach(ch => ch.classList.remove('is-active'));
      chip.classList.add('is-active');
      renderWriteupsGrid(c);
    });
    wrap.appendChild(chip);
  });
}

function renderWriteupsGrid(filterCat = 'ALL'){
  const grid = document.getElementById('writeupsGrid');
  grid.innerHTML = '';
  const list = DATA.writeups.filter(w => filterCat === 'ALL' || w.category.toUpperCase() === filterCat);

  if (!list.length){
    grid.appendChild(el('p', 'body-text', 'No writeups in this category yet.'));
    return;
  }

  list.forEach(w => {
    const card = el('div', 'card');
    card.innerHTML = `
      <h3 class="card-title">${w.title}</h3>
      <div class="card-badges">
        <span class="badge badge-accent">${w.vuln}</span>
        <span class="badge">${w.difficulty.toUpperCase()}</span>
        <span class="badge">${w.platform}</span>
      </div>
      <p class="card-desc">${w.desc}</p>
      <div class="card-badges">${w.tags.map(t => `<span class="badge">${t}</span>`).join('')}</div>
      <div class="card-foot">
        <span class="mini-date">${w.date}</span>
        <button class="card-link" data-open-writeup="${w.id}">READ →</button>
      </div>`;
    grid.appendChild(card);
  });

  grid.querySelectorAll('[data-open-writeup]').forEach(btn => {
    btn.addEventListener('click', () => openWriteup(btn.dataset.openWriteup));
  });
}

function openWriteup(id){
  const meta = DATA.writeups.find(w => w.id === id);
  const detail = document.getElementById('writeupDetail');
  const body = document.getElementById('writeupDetailBody');
  detail.hidden = false;
  document.getElementById('writeupsGrid').style.display = 'none';
  document.getElementById('writeupCategories').style.display = 'none';

  const sections = (DATA.writeupDetail.id === id) ? DATA.writeupDetail.sections : DATA.writeupDetail.sections;

  body.innerHTML = `
    <div class="card-badges" style="margin-bottom:.8rem;">
      <span class="badge badge-accent">${meta ? meta.vuln : ''}</span>
      <span class="badge">${meta ? meta.platform : ''}</span>
      <span class="badge">${meta ? meta.date : ''}</span>
    </div>
    <h2 style="margin:0 0 1.4rem;">${meta ? meta.title : 'Writeup'}</h2>
    ${sections.map(s => `
      <div class="wu-step">
        <h4>${s.n} — ${s.h}</h4>
        <p>${s.t}</p>
        ${s.code ? `<div class="code-block">${s.code}</div>` : ''}
      </div>
    `).join('')}
    <div class="disclaimer">
      All testing shown here was performed in an authorized lab environment (PortSwigger Web Security Academy / permitted training platforms). Real-world security testing is performed only with explicit written authorization.
    </div>`;

  detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.getElementById('closeWriteupDetail').addEventListener('click', () => {
  document.getElementById('writeupDetail').hidden = true;
  document.getElementById('writeupsGrid').style.display = '';
  document.getElementById('writeupCategories').style.display = '';
});

/* ============================================================
   BUG BOUNTY
   ============================================================ */
function renderBounty(){
  const statsWrap = document.getElementById('bountyStats');
  DATA.bountyStats.forEach(s => {
    const card = el('div', 'stat-card');
    card.innerHTML = `<div class="stat-num" style="font-size:1.5rem;">${s.value}</div><div class="stat-label">${s.label}</div>`;
    statsWrap.appendChild(card);
  });

  const tbody = document.querySelector('#bountyTable tbody');
  DATA.bountyTable.forEach(row => {
    const tr = el('tr');
    const statusBadgeClass = row.status === 'Resolved' || row.status === 'Accepted' ? 'badge-accent'
      : row.status === 'Duplicate' ? 'badge-warn' : 'badge';
    tr.innerHTML = `
      <td>${row.program}</td>
      <td>${row.vuln}</td>
      <td>${row.severity}</td>
      <td><span class="badge ${statusBadgeClass}">${row.status.toUpperCase()}</span></td>
      <td>${row.date}</td>`;
    tbody.appendChild(tr);
  });
}

/* ============================================================
   PROJECTS
   ============================================================ */
function renderProjects(){
  const grid = document.getElementById('projectsGrid');
  DATA.projects.forEach(p => {
    const card = el('div', 'card');
    card.innerHTML = `
      <div class="project-head">
        <div class="project-icon">${p.icon}</div>
        <div>
          <h3 class="card-title">${p.name}</h3>
          <div class="status-line ${statusClass(p.status)}">${statusIcon(p.status)} ${p.status.toUpperCase()}</div>
        </div>
      </div>
      <p class="card-desc">${p.desc}</p>
      <div class="card-badges">${p.stack.map(t => `<span class="badge">${t}</span>`).join('')}</div>
      <div class="card-foot">
        <a class="card-link" href="${p.github}" target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
        ${p.demo ? `<a class="card-link" href="${p.demo}" target="_blank" rel="noopener noreferrer">LIVE DEMO ↗</a>` : ''}
      </div>`;
    grid.appendChild(card);
  });
}

/* ============================================================
   KNOWLEDGE BASE
   ============================================================ */
function renderKnowledge(){
  const catNav = document.getElementById('kbCategories');
  const content = document.getElementById('kbContent');
  const categories = Object.keys(DATA.knowledge);

  categories.forEach((cat, i) => {
    const btn = el('button', 'kb-cat-btn' + (i === 0 ? ' is-active' : ''), cat.toUpperCase());
    btn.type = 'button';
    btn.addEventListener('click', () => {
      catNav.querySelectorAll('.kb-cat-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderKbContent(cat);
    });
    catNav.appendChild(btn);
  });

  function renderKbContent(cat, query = ''){
    content.innerHTML = '';
    const topics = DATA.knowledge[cat].filter(t =>
      !query || t.topic.toLowerCase().includes(query) || t.def.toLowerCase().includes(query)
    );
    if (!topics.length){
      content.appendChild(el('p', 'body-text', 'No matching topics found.'));
      return;
    }
    topics.forEach(t => {
      const wrap = el('div', 'kb-topic');
      const head = el('button', 'kb-topic-head');
      head.type = 'button';
      head.innerHTML = `<span>${t.topic}</span><span class="chevron">▸</span>`;
      const bodyDiv = el('div', 'kb-topic-body');
      bodyDiv.innerHTML = `
        <dl>
          <dt>DEFINITION</dt><dd>${t.def}</dd>
          <dt>HOW IT WORKS</dt><dd>${t.how}</dd>
          <dt>DETECTION</dt><dd>${t.detect}</dd>
          <dt>EXAMPLES</dt><dd><ul>${t.examples.map(e => `<li>${e}</li>`).join('')}</ul></dd>
          ${t.prevention.length ? `<dt>PREVENTION</dt><dd><ul>${t.prevention.map(e => `<li>${e}</li>`).join('')}</ul></dd>` : ''}
          ${t.subtopics.length ? `<dt>SUBTOPICS</dt><dd><ul>${t.subtopics.map(e => `<li>${e}</li>`).join('')}</ul></dd>` : ''}
        </dl>`;
      head.addEventListener('click', () => wrap.classList.toggle('is-open'));
      wrap.appendChild(head);
      wrap.appendChild(bodyDiv);
      content.appendChild(wrap);
    });
  }

  renderKbContent(categories[0]);

  document.getElementById('kbSearch').addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    const activeCat = catNav.querySelector('.kb-cat-btn.is-active').textContent;
    const matchKey = categories.find(c => c.toUpperCase() === activeCat);
    renderKbContent(matchKey, q);
  });
}

/* ============================================================
   CTFs
   ============================================================ */
function renderCtfs(){
  const statsWrap = document.getElementById('ctfCategoryStats');
  DATA.ctfCategoryStats.forEach(s => {
    const card = el('div', 'stat-card');
    card.innerHTML = `<div class="stat-num" style="font-size:1.5rem;">${s.value}</div><div class="stat-label">${s.label}</div>`;
    statsWrap.appendChild(card);
  });

  const grid = document.getElementById('ctfGrid');
  DATA.ctfs.forEach(c => {
    const card = el('div', 'card');
    card.innerHTML = `
      <h3 class="card-title">${c.name}</h3>
      <div class="card-badges">
        <span class="badge badge-accent">${c.platform.toUpperCase()}</span>
        <span class="badge">${c.date}</span>
      </div>
      <div class="card-meta-row">
        <span>RANK: ${c.rank}</span><span>SCORE: ${c.score}</span><span>SOLVED: ${c.solved}</span>
      </div>
      <div class="card-badges">${c.categories.map(t => `<span class="badge">${t}</span>`).join('')}</div>`;
    grid.appendChild(card);
  });
}

/* ============================================================
   RESOURCES
   ============================================================ */
function renderResources(){
  const wrap = document.getElementById('resourcesWrap');
  Object.entries(DATA.resources).forEach(([section, items]) => {
    const secEl = el('div', 'resource-section');
    secEl.innerHTML = `<h3>${section}</h3>`;
    const grid = el('div', 'resource-grid');
    items.forEach(r => {
      const a = el('a', 'resource-card');
      a.href = r.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.innerHTML = `<span class="rname">${r.name}</span><span class="rdesc">${r.desc}</span>`;
      grid.appendChild(a);
    });
    secEl.appendChild(grid);
    wrap.appendChild(secEl);
  });
}

/* ============================================================
   ACHIEVEMENTS
   ============================================================ */
function renderAchievements(){
  const list = document.getElementById('timelineList');
  DATA.achievements.forEach(a => {
    const li = el('li', 'tl-item' + (a.featured ? ' is-featured' : ''));
    li.innerHTML = `
      <div class="tl-date">${a.date}</div>
      <h3 class="tl-title">${a.title}</h3>
      <p class="tl-desc">${a.desc}</p>`;
    list.appendChild(li);
  });
}

/* ============================================================
   CONTACT FORM — client-side validation, no external calls
   ============================================================ */
function initContactForm(){
  const form = document.getElementById('contactForm');
  const status = document.getElementById('cfStatus');

  function sanitize(str){
    return str.replace(/[<>]/g, '');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('cfName');
    const email = document.getElementById('cfEmail');
    const message = document.getElementById('cfMessage');
    const nameErr = document.getElementById('cfNameErr');
    const emailErr = document.getElementById('cfEmailErr');
    const messageErr = document.getElementById('cfMessageErr');

    nameErr.textContent = ''; emailErr.textContent = ''; messageErr.textContent = '';

    const nameVal = sanitize(name.value.trim());
    const emailVal = sanitize(email.value.trim());
    const messageVal = sanitize(message.value.trim());

    if (!nameVal){ nameErr.textContent = 'Please enter your name.'; valid = false; }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)){ emailErr.textContent = 'Please enter a valid email address.'; valid = false; }
    if (!messageVal || messageVal.length < 10){ messageErr.textContent = 'Message should be at least 10 characters.'; valid = false; }

    if (!valid){ status.textContent = ''; return; }

    // No backend is wired up — this is a static portfolio.
    status.textContent = 'Message ready — connect a backend or mail service to deliver it.';
    form.reset();
  });
}

/* ============================================================
   Download CV (placeholder — no file attached)
   ============================================================ */
document.getElementById('downloadCvBtn').addEventListener('click', (e) => {
  e.preventDefault();
  alert('Add a CV file link here (e.g. /assets/D-Sneha-CV.pdf) to enable this button.');
});

/* ============================================================
   Init
   ============================================================ */
renderHomeFeatured();
renderRoadmap();
renderLabsFilters();
renderLabsGrid();
renderWriteupCategories();
renderWriteupsGrid();
renderBounty();
renderProjects();
renderKnowledge();
renderCtfs();
renderResources();
renderAchievements();
initContactForm();