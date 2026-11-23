/**
 * Sourabh Jala - Cybersecurity & VAPT Portfolio Website
 * File: js/main.js
 * Description: Vanilla JavaScript for interactive functionality
 * Dependencies: None (Pure Vanilla JS, no external libraries)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // =========================================================================
  // 1. DOM Element References
  // =========================================================================
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top');

  // Modal elements
  const projectModal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalTools = document.getElementById('modal-tools');
  const modalDesc = document.getElementById('modal-desc');
  const modalMethodology = document.getElementById('modal-methodology');
  const modalFindings = document.getElementById('modal-findings');
  const modalRemediation = document.getElementById('modal-remediation');
  const modalMedium = document.getElementById('modal-medium');
  const modalTriggers = document.querySelectorAll('.btn-modal-trigger');

  // Fade-in animation elements
  const fadeElements = document.querySelectorAll('.fade-in');

  // All tracked sections for scroll spy
  const sections = document.querySelectorAll('section[id]');

  // =========================================================================
  // 2. Mobile Hamburger Menu Toggle
  // =========================================================================
  /**
   * Toggles the mobile navigation drawer and updates ARIA accessibility attributes.
   */
  function toggleMobileMenu() {
    const isOpen = navMenu.classList.contains('open');
    if (isOpen) {
      closeMobileMenu();
    } else {
      navMenu.classList.add('open');
      navToggle.classList.add('open');
      navToggle.setAttribute('aria-expanded', 'true');
    }
  }

  /**
   * Closes the mobile navigation menu.
   */
  function closeMobileMenu() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
  }

  // Close mobile menu whenever any navigation link is clicked
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Close mobile menu if clicked outside
  document.addEventListener('click', (event) => {
    if (
      navMenu &&
      navMenu.classList.contains('open') &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      closeMobileMenu();
    }
  });

  // =========================================================================
  // 3. Navbar Background Style Change on Scroll
  // =========================================================================
  /**
   * Adds 'scrolled' class with background blur & shadow when page is scrolled down.
   */
  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // =========================================================================
  // 4. Back To Top Button Visibility & Click
  // =========================================================================
  /**
   * Shows back-to-top button after scrolling down 300px.
   */
  function handleBackToTopVisibility() {
    if (backToTopBtn) {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // =========================================================================
  // 5. Active Navbar Link Highlighting (Scroll Spy)
  // =========================================================================
  /**
   * Detects the section currently in viewport and highlights its corresponding nav link.
   */
  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 120; // Offset for sticky navbar

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // Combine scroll events using passive listener for optimal performance
  window.addEventListener('scroll', () => {
    handleNavbarScroll();
    handleBackToTopVisibility();
    updateActiveNavLink();
  }, { passive: true });

  // Run on initial load
  handleNavbarScroll();
  handleBackToTopVisibility();
  updateActiveNavLink();

  // =========================================================================
  // 6. Smooth Scrolling for Anchor Links
  // =========================================================================
  /**
   * Smooth scrolls to anchor links respecting top navbar offset.
   */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 70;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // =========================================================================
  // 7. Scroll Animations (Intersection Observer API)
  // =========================================================================
  /**
   * Observes elements with .fade-in and adds .is-visible class when entering viewport.
   */
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.12
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // Animate once
        }
      });
    }, observerOptions);

    fadeElements.forEach((el) => {
      scrollObserver.observe(el);
    });
  } else {
    // Fallback for older browsers without Intersection Observer support
    fadeElements.forEach((el) => {
      el.classList.add('is-visible');
    });
  }

  // =========================================================================
  // 8. Project Details Modal Popup
  // =========================================================================
  /**
   * Opens modal popup and injects specific project information from data-attributes.
   * @param {HTMLElement} card - The project article card element
   */
  function openProjectModal(card) {
    if (!card) return;

    // Extract project metadata
    const title = card.getAttribute('data-title') || 'Project Details';
    const category = card.getAttribute('data-category') || 'Cybersecurity / VAPT';
    const description = card.getAttribute('data-description') || '';
    const tools = card.getAttribute('data-tools') || '';
    const methodology = card.getAttribute('data-methodology') || 'Methodology details pending.';
    const findings = card.getAttribute('data-findings') || 'Findings details pending.';
    const remediation = card.getAttribute('data-remediation') || 'Remediation details pending.';
    const mediumUrl = card.getAttribute('data-medium') || 'https://medium.com';

    // Populate modal DOM
    modalTitle.textContent = title;
    modalCategory.textContent = category;
    modalTools.textContent = tools ? `Tools Used: ${tools}` : '';
    modalDesc.textContent = description;
    modalMethodology.textContent = methodology;
    modalFindings.textContent = findings;
    modalRemediation.textContent = remediation;
    if (modalMedium) {
      modalMedium.setAttribute('href', mediumUrl);
    }

    // Show modal & prevent background scrolling
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Focus on close button for accessibility
    if (modalClose) {
      modalClose.focus();
    }
  }

  /**
   * Closes the active project details modal.
   */
  function closeProjectModal() {
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Attach click listener to each "View Details" button
  modalTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-target');
      const projectCard = document.getElementById(`project-card-${targetId}`) || btn.closest('.project-card');
      openProjectModal(projectCard);
    });
  });

  // Close modal via close 'X' button
  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  // Close modal via secondary bottom button
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  // Close modal on click outside modal content (overlay backdrop)
  if (projectModal) {
    projectModal.addEventListener('click', (event) => {
      if (event.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  // Close modal on Escape key press
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && projectModal && projectModal.classList.contains('open')) {
      closeProjectModal();
    }
  });

  // =========================================================================
  // 9. Contact Form Validation Feedback (Client-Side Enhancer)
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      const emailField = contactForm.querySelector('input[name="email"]');
      if (emailField && !emailField.value.includes('@')) {
        e.preventDefault();
        alert('Please enter a valid email address.');
        emailField.focus();
      }
    });
  }

  // =========================================================================
  // 10. Kali Linux Terminal Chatbot Assistant
  // =========================================================================
  const termLauncher = document.getElementById('terminal-launcher');
  const termWindow = document.getElementById('terminal-window');
  const termClose = document.getElementById('term-close');
  const termMin = document.getElementById('term-min');
  const termMax = document.getElementById('term-max');
  const termLogs = document.getElementById('terminal-logs');
  const termForm = document.getElementById('terminal-form');
  const termInput = document.getElementById('terminal-input');
  const termChips = document.querySelectorAll('.term-chip');

  let termInitialized = false;
  const cmdHistory = [];
  let historyIndex = -1;

  function toggleTerminal() {
    if (!termWindow) return;
    const isOpen = termWindow.classList.contains('open');
    if (isOpen) {
      closeTerminal();
    } else {
      openTerminal();
    }
  }

  function openTerminal() {
    if (!termWindow) return;
    termWindow.classList.add('open');
    termWindow.setAttribute('aria-hidden', 'false');
    if (!termInitialized) {
      initTerminalBanner();
      termInitialized = true;
    }
    if (termInput) {
      setTimeout(() => termInput.focus(), 150);
    }
  }

  function closeTerminal() {
    if (!termWindow) return;
    termWindow.classList.remove('open');
    termWindow.setAttribute('aria-hidden', 'true');
  }

  function toggleMaximizeTerminal() {
    if (!termWindow) return;
    termWindow.classList.toggle('maximized');
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function appendLog(rawHtml) {
    if (!termLogs) return;
    const entry = document.createElement('div');
    entry.className = 'term-entry';
    entry.innerHTML = rawHtml;
    termLogs.appendChild(entry);
    termLogs.scrollTop = termLogs.scrollHeight;
  }

  function initTerminalBanner() {
    const bannerHtml = `
      <div class="term-banner-box">
        <span class="term-highlight">Kali GNU/Linux Rolling [Release 2025.1]</span><br>
        Host: <span class="term-highlight">VMware Virtual Platform (x86_64)</span><br>
        User: <span class="term-success">sourabh@kali</span> (Sourabh Jala &bull; VAPT &amp; Offensive Security)<br>
        Location: <span class="term-highlight">Delhi, India</span> &bull; Target: <span class="term-success">Entry-Level VAPT / Pentesting</span><br>
        ------------------------------------------------------------<br>
        Type <span class="term-highlight">'help'</span> for available commands, or ask any question!
      </div>
    `;
    appendLog(bannerHtml);
  }

  function executeCommand(cmdText) {
    const cleanCmd = cmdText.trim();
    if (!cleanCmd) return;

    // Echo command with prompt
    const echoHtml = `
      <div class="term-cmd-echo">
        <span class="term-user">sourabh㉿kali</span><span class="term-colon">:</span><span class="term-path">~</span><span class="term-dollar">$</span>
        <span>${escapeHtml(cleanCmd)}</span>
      </div>
    `;
    appendLog(echoHtml);

    // Save to history
    cmdHistory.push(cleanCmd);
    historyIndex = cmdHistory.length;

    // Process
    processCommand(cleanCmd.toLowerCase());
  }

  function processCommand(rawInput) {
    const input = rawInput.trim();

    if (input === 'clear' || input === 'cls') {
      if (termLogs) termLogs.innerHTML = '';
      return;
    }

    if (input === 'exit' || input === 'quit') {
      closeTerminal();
      return;
    }

    if (input === 'help' || input === '?') {
      appendLog(`
        <div class="term-output-text">
          <span class="term-highlight">=== Available Kali Terminal Commands ===</span><br>
          &bull; <span class="term-highlight">whoami</span>       : Display identity and target security role<br>
          &bull; <span class="term-highlight">about</span>        : Professional background, CTF rank &amp; focus<br>
          &bull; <span class="term-highlight">skills</span>       : Security domains, protocols, and scripting languages<br>
          &bull; <span class="term-highlight">tools</span>        : Burp Suite, Nmap, Wireshark, ffuf, Nessus, Splunk, Kali<br>
          &bull; <span class="term-highlight">projects</span>     : SMBGhost (CVE-2020-0796), Web App Pentest &amp; Incident Analysis<br>
          &bull; <span class="term-highlight">education</span>    : YMCA &amp; Delhi University degrees and GPAs<br>
          &bull; <span class="term-highlight">certs</span>        : YMCA &amp; Tutedude Cybersecurity certifications<br>
          &bull; <span class="term-highlight">contact</span>      : Email, phone number, location, and social links<br>
          &bull; <span class="term-highlight">medium</span>       : View offensive security write-ups on Medium<br>
          &bull; <span class="term-highlight">sudo hire</span>    : Authenticate recruitment privileges (Easter Egg)<br>
          &bull; <span class="term-highlight">clear</span>        : Reset/clear terminal screen<br>
          <span class="term-warning">Note:</span> You can also ask natural questions (e.g., 'What is your GPA?', 'How do I contact you?').
        </div>
      `);
      return;
    }

    if (input === 'whoami' || input === 'id') {
      appendLog(`
        <div class="term-output-text">
          <span class="term-success">uid=1000(sourabh) gid=1000(pentester) groups=1000(vapt),27(sudo),1001(ethical-hackers)</span><br>
          Name: <span class="term-highlight">Sourabh Jala</span><br>
          Role: <span class="term-highlight">Cybersecurity Student | Entry-Level VAPT / Penetration Tester</span><br>
          Location: <span class="term-highlight">Delhi, India</span><br>
          Focus: Web Application VAPT, Network Security, CVE Exploitation &amp; Incident Triage.
        </div>
      `);
      return;
    }

    if (input === 'about' || input.includes('about') || input === 'cat about.txt') {
      appendLog(`
        <div class="term-output-text">
          <span class="term-highlight">=== About Sourabh Jala ===</span><br>
          Cybersecurity student focused on VAPT and offensive security with hands-on experience in web and network penetration testing, vulnerability assessment, and CTFs.<br>
          &bull; Regularly compete in CTF competitions, consistently ranking in the <span class="term-success">top 10&ndash;13</span>.<br>
          &bull; Skilled in building isolated VMware labs, analyzing CVEs (such as SMBGhost CVE-2020-0796), and extracting incident evidence from PCAPs and Base64 logs.<br>
          &bull; Currently seeking an entry-level VAPT / Penetration Tester role in Delhi, India or remote.
        </div>
      `);
      return;
    }

    if (input === 'skills' || input.includes('skill') || input === 'cat skills.txt') {
      appendLog(`
        <div class="term-output-text">
          <span class="term-highlight">=== Technical Skills ===</span><br>
          &bull; <span class="term-highlight">Domains:</span> VAPT, Web Application Security, Network Security Penetration Testing, Incident Investigation<br>
          &bull; <span class="term-highlight">Networking:</span> TCP/IP, DNS, HTTP/HTTPS, Firewalls, Wireshark PCAP Packet Triage<br>
          &bull; <span class="term-highlight">Scripting:</span> Python, Bash Shell Scripting<br>
          &bull; <span class="term-highlight">Vulnerabilities Audited:</span> CVE-2020-0796 (SMBGhost), JWT privilege escalation, BOLA/IDOR, SQLi, XSS
        </div>
      `);
      return;
    }

    if (input === 'tools' || input.includes('tool') || input === 'which tools') {
      appendLog(`
        <div class="term-output-text">
          <span class="term-highlight">=== Security Tooling Suite ===</span><br>
          &bull; <span class="term-highlight">Burp Suite:</span> Interception proxy, repeater, JWT token tampering, request fuzzing<br>
          &bull; <span class="term-highlight">Nmap:</span> Host discovery, port scanning, SMB/445 service auditing, NSE scripting<br>
          &bull; <span class="term-highlight">Wireshark:</span> Deep packet inspection, TCP stream reconstruction, PCAP triage<br>
          &bull; <span class="term-highlight">ffuf:</span> Ultra-fast web directory and virtual host fuzzing<br>
          &bull; <span class="term-highlight">Nessus:</span> Automated enterprise vulnerability assessment &amp; CVE compliance<br>
          &bull; <span class="term-highlight">Splunk:</span> SIEM log ingestion, SPL search queries, audit log correlation<br>
          &bull; <span class="term-highlight">Kali Linux &amp; VMware:</span> Daily-driver offensive environment and isolated virtualization
        </div>
      `);
      return;
    }

    if (input === 'projects' || input.includes('project') || input === 'ls -la projects') {
      appendLog(`
        <div class="term-output-text">
          <span class="term-highlight">=== Academic &amp; Lab Projects ===</span><br>
          1. <span class="term-highlight">Windows SMBGhost Security Assessment And Exploitation</span><br>
             &bull; CVE-2020-0796 assessment affecting SMBv3 on Windows 10.<br>
             &bull; Isolated Kali Linux &ndash; Windows 10 VMware lab, SMB/445 enumeration via Nmap, packet analysis via Wireshark, and Python test scripts.<br>
          2. <span class="term-highlight">Enterprise Web App Penetration Testing &amp; Incident Analysis</span><br>
             &bull; Web recon &amp; ffuf directory fuzzing on custom enterprise app.<br>
             &bull; Exploited JWT flaws for guest-to-admin escalation, followed by SSH access.<br>
             &bull; PCAP packet inspection, Linux shell investigation, and Base64 log analysis.<br>
          3. <span class="term-highlight">Competitive CTF Engagements (Top 10&ndash;13 Rankings)</span><br>
             &bull; Multi-disciplinary offensive challenges across web, network, and forensic triage.<br>
          4. <span class="term-highlight">Network Recon &amp; Packet Analysis Automation Toolkit</span><br>
             &bull; Python &amp; Bash scripts automating port discovery and PCAP packet extraction.
        </div>
      `);
      return;
    }

    if (input === 'education' || input.includes('education') || input.includes('degree') || input.includes('gpa')) {
      appendLog(`
        <div class="term-output-text">
          <span class="term-highlight">=== Education &amp; Academics ===</span><br>
          &bull; <span class="term-highlight">Cybersecurity And Ethical Hacker</span> (2023 &ndash; 2024)<br>
            Institution: YMCA &bull; <span class="term-success">GPA: 7.5 / 10</span><br>
          &bull; <span class="term-highlight">Bachelor's Degree</span> (2023 &ndash; 2026)<br>
            Institution: Delhi University &bull; <span class="term-success">GPA: 7.9 / 10</span>
        </div>
      `);
      return;
    }

    if (input === 'certs' || input === 'certifications' || input.includes('cert')) {
      appendLog(`
        <div class="term-output-text">
          <span class="term-highlight">=== Validated Certifications ===</span><br>
          &bull; <span class="term-success">[VERIFIED]</span> CyberSecurity And Ethical Hacker &ndash; YMCA<br>
          &bull; <span class="term-success">[VERIFIED]</span> Cyber Security &ndash; Tutedude<br>
          &bull; <span class="term-success">[ACHIEVED]</span> Top 10&ndash;13 Rankings in Competitive CTF Events
        </div>
      `);
      return;
    }

    if (input === 'contact' || input.includes('contact') || input.includes('email') || input.includes('phone') || input.includes('reach')) {
      appendLog(`
        <div class="term-output-text">
          <span class="term-highlight">=== Contact Coordinates ===</span><br>
          &bull; Email: <a href="mailto:skumarjala@gmail.com" class="term-link-out">skumarjala@gmail.com</a><br>
          &bull; Phone: <a href="tel:+919953654487" class="term-link-out">+91-9953654487</a><br>
          &bull; Location: Delhi, India<br>
          &bull; Medium: <a href="https://medium.com/@skumarjala" target="_blank" class="term-link-out">https://medium.com/@skumarjala</a><br>
          &bull; LinkedIn: <a href="https://linkedin.com" target="_blank" class="term-link-out">linkedin.com</a>
        </div>
      `);
      return;
    }

    if (input === 'medium' || input.includes('medium') || input.includes('blog') || input.includes('writeup')) {
      appendLog(`
        <div class="term-output-text">
          <span class="term-highlight">=== Medium Profile &amp; Security Write-ups ===</span><br>
          Read detailed walkthroughs on penetration testing, CTF problem solving, and vulnerability assessments:<br>
          &rarr; <a href="https://medium.com/@skumarjala" target="_blank" class="term-link-out">https://medium.com/@skumarjala</a>
        </div>
      `);
      return;
    }

    if (input === 'sudo hire' || input === 'hire' || input.includes('hire') || input.includes('recruit')) {
      appendLog(`
        <div class="term-output-text">
          [sudo] password for sourabh: **********<br>
          <span class="term-success">[+] ACCESS GRANTED! Root recruitment privileges verified.</span><br>
          <span class="term-highlight">🎉 Congratulations on selecting Sourabh Jala!</span><br>
          A dedicated VAPT specialist ready to fortify your systems.<br>
          Send an official offer letter or interview invitation to: <a href="mailto:skumarjala@gmail.com" class="term-link-out">skumarjala@gmail.com</a>
        </div>
      `);
      return;
    }

    if (input === 'date') {
      appendLog(`<div class="term-output-text">${new Date().toString()}</div>`);
      return;
    }

    // Conversational fallback
    if (input.startsWith('hi') || input.startsWith('hello') || input.startsWith('hey')) {
      appendLog(`
        <div class="term-output-text">
          Hello! I am Sourabh Jala's interactive Kali Linux Terminal Assistant.<br>
          You can explore my background by typing <span class="term-highlight">'whoami'</span>, <span class="term-highlight">'skills'</span>, <span class="term-highlight">'projects'</span>, or <span class="term-highlight">'help'</span>!
        </div>
      `);
      return;
    }

    // Unrecognized command
    appendLog(`
      <div class="term-output-text">
        <span class="term-warning">bash: ${escapeHtml(rawInput)}: command not found</span><br>
        Type <span class="term-highlight">'help'</span> to see all available commands, or ask about Sourabh's skills, projects, or education.
      </div>
    `);
  }

  // Event Listeners for Terminal
  if (termLauncher) {
    termLauncher.addEventListener('click', toggleTerminal);
  }

  if (termClose) {
    termClose.addEventListener('click', closeTerminal);
  }

  if (termMin) {
    termMin.addEventListener('click', closeTerminal);
  }

  if (termMax) {
    termMax.addEventListener('click', toggleMaximizeTerminal);
  }

  if (termForm) {
    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!termInput) return;
      const cmd = termInput.value;
      if (cmd.trim()) {
        executeCommand(cmd);
        termInput.value = '';
      }
    });
  }

  // Quick Command Chips
  termChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) {
        if (!termWindow.classList.contains('open')) {
          openTerminal();
        }
        executeCommand(cmd);
        if (termInput) termInput.focus();
      }
    });
  });

  // History Navigation with Up / Down Arrows
  if (termInput) {
    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        if (cmdHistory.length > 0 && historyIndex > 0) {
          historyIndex--;
          termInput.value = cmdHistory[historyIndex];
        }
        e.preventDefault();
      } else if (e.key === 'ArrowDown') {
        if (historyIndex < cmdHistory.length - 1) {
          historyIndex++;
          termInput.value = cmdHistory[historyIndex];
        } else {
          historyIndex = cmdHistory.length;
          termInput.value = '';
        }
        e.preventDefault();
      }
    });
  }
});

