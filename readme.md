# 🛡️ Sourabh Jala — Personal Cybersecurity & VAPT Portfolio

A clean, modern, recruiter-ready personal cybersecurity portfolio website built specifically for **Vulnerability Assessment and Penetration Testing (VAPT)** students, offensive security enthusiasts, and ethical hackers.

Designed with an ultra-clean **Light Mode theme** for maximum readability, zero build-step requirement, and instant drag-and-drop deployment via Netlify or GitHub Pages.

---

## 📁 1. Project Structure

```text
portfolio/
├── index.html                   # Main semantic HTML5 webpage with all 9 core sections
├── css/
│   └── style.css                # Pure CSS3 stylesheet with custom properties (:root)
├── js/
│   └── main.js                  # Vanilla JavaScript (nav, modals, smooth scroll, observer)
├── assets/
│   ├── images/
│   │   └── profile-placeholder.svg  # Default avatar (replace with your photo)
│   ├── certificates/
│   │   └── .gitkeep             # Directory for credential images/badges
│   └── resume/
│       └── .gitkeep             # Directory for resume.pdf
└── README.md                    # Setup, customization, and deployment documentation
```

---

## ⚡ 2. Quick Start (3 Steps)

1. **Download or clone** this repository/folder onto your computer.
2. **Double-click `index.html`** to open it directly in any web browser (Chrome, Firefox, Safari, Edge). It works immediately with **zero build steps** and **no local server required**.
3. **Customize your content** by following the step-by-step table below.

---

## ✏️ 3. How to Customize (Step-by-Step for Beginners)

Every customizable item in `index.html` is marked with a comment:  
`<!-- REPLACE -->`  
Open `index.html` in your favorite text editor (VS Code, Notepad++, Sublime Text) and search (`Ctrl + F` or `Cmd + F`) for `<!-- REPLACE -->`.

| What to Change | Where to Edit | What to Look For |
|---|---|---|
| **Your Name** | `index.html` | Search `<!-- REPLACE: Brand / Logo Text -->` and `<!-- REPLACE: Hero Greeting & Full Name -->` |
| **Role / Tagline** | `index.html` | Search `<!-- REPLACE: Role / Title -->` and `<!-- REPLACE: Short Tagline -->` |
| **Profile Photo** | `assets/images/` & `index.html` | Save your square headshot as `assets/images/profile.jpg`, then update `<img src="assets/images/profile.jpg">` in the Hero section |
| **About Me & Career Mission** | `index.html` | Search `<!-- REPLACE: About Me Paragraph 1 -->` and `<!-- REPLACE: Career Goal Statement -->` |
| **Focus Areas / Badges** | `index.html` | Search `<!-- REPLACE: Areas of Interest Pills -->` to adjust your specialty tags |
| **Skills & Proficiency** | `index.html` | Search `<!-- REPLACE: Skill Name & Proficiency -->` to edit skill names and progress percentages |
| **Projects & Modals** | `index.html` | Update project cards and `data-medium` write-up links |
| **Certifications** | `index.html` | Search `<!-- REPLACE: Certificate 1 -->` to update cert names, dates, and verification links |
| **Resume File** | `assets/resume/` | Place your resume PDF in `assets/resume/resume.pdf` |
| **Accent Colors** | `css/style.css` | Edit `:root` variables at the top of `style.css` (e.g., change `--accent: #0284c7;` to your preferred color) |
| **Contact Form Email** | `index.html` | Form action is preconfigured for `skumarjala@gmail.com` via FormSubmit |
| **Social Media & Links** | `index.html` | Pre-populated with your email, phone (`+91-9953654487`), LinkedIn, and Medium links |
| **Kali Terminal Bot** | `index.html` & `js/main.js` | Interactive Kali Linux terminal bot responding to commands like `whoami`, `skills`, `projects`, `contact`, `medium`, and natural questions |

---

## 🚀 4. How to Deploy on Netlify (Drag-and-Drop)

Netlify is the fastest way to get your portfolio live with a free SSL certificate (`https://`):

1. **Sign Up / Log In**: Visit [Netlify.com](https://www.netlify.com) and create a free account.
2. **Access Dashboard**: From your Netlify team dashboard, go to the **"Sites"** tab.
3. **Deploy Manually**: Scroll down to the bottom where you see the upload box: *"Want to deploy a new site without connecting to Git? Drag and drop your site output folder here"*.
4. **Drag & Drop**: Drag your entire `Portfolio` folder directly onto the dashed drop zone.
5. **Instant Live Link**: Netlify will upload your files in ~5 seconds and assign you a live production URL (e.g., `https://sourabh-jala-vapt.netlify.app`).
6. **Set a Custom Site Name**:
   - Click **"Site configuration"** &rarr; **"Change site name"**.
   - Change it to something clean like `sourabhjala-vapt` or `sourabh-jala-portfolio`.
7. **(Optional) Connect Custom Domain**: Go to **"Domain management"** if you own a `.com` or `.tech` domain.

---

## 🌐 5. How to Deploy on GitHub Pages (Alternative)

If you prefer hosting directly from your GitHub profile:

1. Create a new public repository on GitHub named `portfolio` (or `<your-username>.github.io`).
2. Clone or push all files (`index.html`, `css/`, `js/`, `assets/`, `README.md`) to the `main` branch.
3. In your GitHub repository, click **Settings** (gear icon) &rarr; **Pages** (in the left sidebar).
4. Under **"Build and deployment"** &rarr; **Branch**, choose `main` and root `/`, then click **Save**.
5. After 1–2 minutes, your website will be live at:  
   `https://<your-username>.github.io/<repo-name>`

---

## 🎯 6. High-Impact Tips for VAPT Students & Recruiters

### 📄 1. Action Verbs for VAPT Resumes & Projects
Recruiters and Lead Penetration Testers look for concrete offensive security verbs:
- **Discovered & Exploited**: Identified BOLA/IDOR vulnerabilities, bypassed authentication mechanisms.
- **Audited & Assessed**: Conducted black-box web application tests against OWASP Top 10 vulnerabilities.
- **Automated**: Scripted multi-threaded Python scanners reducing recon enumeration from hours to minutes.
- **Documented & Remediated**: Formulated actionable remediation diffs, mapped findings to CVSS v3.1 scores, and aligned reports with PTES and NIST 800-115 standards.

### 📸 2. Professional Headshot
- Use a clear, front-facing photo with good lighting and a clean/neutral background.
- Crop the image to a 1:1 square ratio before saving it as `profile.jpg` in `assets/images/`.

### 🛡️ 3. Presenting Projects Ethically
- Always emphasize **authorization and ethical boundaries**: mention that testing was executed against private lab networks, local docker environments, or authorized bounty scopes.
- Include both the **Exploitation Vector** and the **Defensive Remediation**. Offensive security engineers who understand defense and secure code are 10x more valuable to hiring managers.

### 📈 4. Keep Growing
- As you complete TryHackMe rooms, HackTheBox boxes, or earn credentials like eJPT, PNPT, or CompTIA PenTest+, update your skill progress bars and add new cards to the Certifications section!
