document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const mobileToggle = document.querySelector(".mobile-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      mobileToggle.textContent = navMenu.classList.contains("open") ? "✕" : "☰";
    });

    navMenu.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        mobileToggle.textContent = "☰";
      });
    });
  }

  // Dynamic Typing Effect
  const typedTarget = document.querySelector(".typed-text");
  if (typedTarget) {
    const phrases = [
      "Full-Stack Web Developer",
      "MCA Student (Bundelkhand University)",
      "AI & Chatbot Builder",
      "Data Analyst & SQL Specialist",
      "Problem Solver (DSA & Algorithms)"
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 80;

    const typeLoop = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        typedTarget.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 40;
      } else {
        typedTarget.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 90;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 1600; // Pause at end of phrase
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 400; // Pause before typing new phrase
      }

      setTimeout(typeLoop, typeSpeed);
    };

    typeLoop();
  }

  // Project Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        if (filter === "all" || card.dataset.category.includes(filter)) {
          card.style.display = "flex";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(20px)";
          setTimeout(() => {
            card.style.display = "none";
          }, 200);
        }
      });
    });
  });

  // 5-Folder Notes Switcher
  const folderCards = document.querySelectorAll(".folder-card");
  const folderViews = document.querySelectorAll(".folder-view-content");

  folderCards.forEach(card => {
    card.addEventListener("click", () => {
      const targetFolder = card.dataset.folder;

      folderCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");

      folderViews.forEach(view => {
        if (view.id === targetFolder) {
          view.style.display = "block";
          view.style.opacity = "0";
          setTimeout(() => {
            view.style.opacity = "1";
          }, 50);
        } else {
          view.style.display = "none";
        }
      });
    });
  });

  // Clicking on Skill Pill with notes switches to Folder 1 and scrolls to that subject
  document.querySelectorAll(".skill-pill.has-notes").forEach(pill => {
    pill.addEventListener("click", () => {
      const targetId = pill.dataset.targetNote;
      // Activate Semester 1 folder first
      const sem1FolderCard = document.querySelector('.folder-card[data-folder="folder-sem1"]');
      if (sem1FolderCard) sem1FolderCard.click();

      setTimeout(() => {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth", block: "center" });
          targetElement.style.boxShadow = "0 0 35px rgba(56, 189, 248, 0.6)";
          targetElement.style.borderColor = "var(--accent-cyan)";
          setTimeout(() => {
            targetElement.style.boxShadow = "";
            targetElement.style.borderColor = "";
          }, 2500);
        }
      }, 150);
    });
  });

  // Auto-scale live project preview iframes to fit card width cleanly
  const scaleProjectPreviews = () => {
    document.querySelectorAll(".project-iframe-wrap").forEach(wrap => {
      const iframe = wrap.querySelector(".project-live-iframe");
      if (!iframe || !wrap.clientWidth) return;
      const scale = wrap.clientWidth / 1280;
      iframe.style.transform = `scale(${scale})`;
      iframe.style.height = `${Math.ceil(wrap.clientHeight / scale)}px`;
    });
  };
  scaleProjectPreviews();
  window.addEventListener("resize", scaleProjectPreviews);

  // In-Page Document & Live Project Viewer Modal Handler
  const docModal = document.getElementById("docViewerModal");
  const docIframe = document.getElementById("docViewerIframe");
  const docModalTitle = document.getElementById("docModalTitle");
  const docModalDownload = document.getElementById("docModalDownload");
  const docModalNewTab = document.getElementById("docModalNewTab");
  const docModalClose = document.getElementById("docModalClose");

  document.querySelectorAll(".btn-file-preview").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      const path = btn.dataset.docPath;
      const title = btn.dataset.docTitle || "Document Preview";

      if (docIframe && docModal) {
        docIframe.src = path;
        if (docModalTitle) docModalTitle.textContent = title;
        if (docModalDownload) {
          const isWebPreview = /^https?:|\.html$/i.test(path);
          docModalDownload.style.display = isWebPreview ? "none" : "inline-flex";
          docModalDownload.href = path;
        }
        if (docModalNewTab) docModalNewTab.href = path;
        docModal.classList.add("open");
        document.body.style.overflow = "hidden";
      }
    });
  });

  const closeDocModal = () => {
    if (docModal) {
      docModal.classList.remove("open");
      if (docIframe) docIframe.src = "about:blank";
      document.body.style.overflow = "";
    }
  };

  if (docModalClose) docModalClose.addEventListener("click", closeDocModal);
  if (docModal) {
    docModal.addEventListener("click", e => {
      if (e.target === docModal) closeDocModal();
    });
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && docModal && docModal.classList.contains("open")) {
      closeDocModal();
    }
  });

  // Floating AXON AI RAG Chat Application Engine
  const axonLauncher = document.getElementById("axonLauncher");
  const axonWindow = document.getElementById("axonChatWindow");
  const axonClose = document.getElementById("axonCloseBtn");
  const axonForm = document.getElementById("axonChatForm");
  const axonInput = document.getElementById("axonChatInput");
  const axonBody = document.getElementById("axonChatBody");

  if (axonLauncher && axonWindow) {
    axonLauncher.addEventListener("click", () => {
      axonWindow.classList.toggle("open");
      if (axonWindow.classList.contains("open") && axonInput) {
        axonInput.focus();
      }
    });
  }

  if (axonClose && axonWindow) {
    axonClose.addEventListener("click", () => {
      axonWindow.classList.remove("open");
    });
  }

  // RAG Knowledge Base Retrieval Engine
  const ragKnowledgeBase = {
    bio: "Nakul Gupta is an MCA student (2024–2026) at Bundelkhand University, Jhansi. He is a full-stack web developer and aspiring data analyst specializing in React.js, Python, SQL, and AI application development.",
    skills: "Nakul's core technical skills include:\n• Frontend: React.js, JavaScript (ES6+), HTML5, CSS3, Responsive UI\n• Backend & Languages: Python, Java, C, C++, REST APIs, Node.js\n• Data & Analytics: SQL (MySQL/SQLite), Power BI, Excel, Pandas, Matplotlib\n• Core CS: DSA, OOP, DBMS, Computer Networks, Machine Learning basics.",
    axon: "AXON is Nakul's flagship full-stack AI platform. Features include:\n• Glassmorphic React.js + Vite UI with space theme\n• Multi-format document text extraction (PDF, DOCX, TXT, CSV)\n• Stock market technical analysis engine (RSI-14, SMA-20/50, MACD)\n• Node.js / Express backend with JWT auth & SQLite.",
    projects: "Featured live projects (each with its own GitHub repository & live interface):\n1. AXON AI Platform (github.com/guptanakul2004-commits/axon-ai-chatbot)\n2. Smart Distribution & Retail Management Platform (github.com/guptanakul2004-commits/smart-distribution-platform)\n3. Bundelkhand University Web Portal (github.com/guptanakul2004-commits/COLLEGE-WEBSITE)\n4. Taekwondo Sports Platform (github.com/guptanakul2004-commits/sports-website)\n5. Typing Speed & Accuracy Benchmark (github.com/guptanakul2004-commits/typing-master)",
    notes: "Nakul's MCA notes and question papers are organized into 5 clean folders right on this page:\n• MCA 1st Sem: C Programming (Balagurusamy & Kanetkar books), Discrete Math (Units 1–4), COA, FCET, and PMC.\n• Semesters 2–4: Modular upload folders for DBMS, Java, AI/ML, and Project.\n• Previous Year Papers: Bundelkhand University exam papers from 2021 to 2025!\nYou can preview them directly on this page or download them as PDFs.",
    contact: "You can reach Nakul directly:\n• Email: guptanakul2004@gmail.com\n• Phone: +91-9984790925\n• Location: Jhansi, Uttar Pradesh, India\n• Resume: Available for 1-click PDF download on this site!",
    education: "Nakul is pursuing his Master of Computer Applications (MCA) at Bundelkhand University, Jhansi (2024–2026). Prior to this, he completed his Bachelor of Science (B.Sc.) at Bundelkhand University (2021–2024)."
  };

  const getRagResponse = query => {
    const q = query.toLowerCase();

    if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("language") || q.includes("react") || q.includes("python")) {
      return ragKnowledgeBase.skills;
    }
    if (q.includes("axon") || q.includes("ai assistant") || q.includes("chatbot") || q.includes("stock")) {
      return ragKnowledgeBase.axon;
    }
    if (q.includes("note") || q.includes("paper") || q.includes("book") || q.includes("mca") || q.includes("semester") || q.includes("discrete") || q.includes("coa") || q.includes("fcet") || q.includes("pmc")) {
      return ragKnowledgeBase.notes;
    }
    if (q.includes("project") || q.includes("portfolio") || q.includes("work") || q.includes("build")) {
      return ragKnowledgeBase.projects;
    }
    if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("call") || q.includes("hire") || q.includes("reach")) {
      return ragKnowledgeBase.contact;
    }
    if (q.includes("education") || q.includes("college") || q.includes("university") || q.includes("degree") || q.includes("bu") || q.includes("jhansi")) {
      return ragKnowledgeBase.education;
    }
    if (q.includes("resume") || q.includes("cv")) {
      return "You can download Nakul's official ATS resume directly using the '📄 Resume' button in the navigation or from the hero section!";
    }
    if (q.includes("who is") || q.includes("about") || q.includes("nakul") || q.includes("hi") || q.includes("hello")) {
      return `Hello! ${ragKnowledgeBase.bio}\n\nFeel free to ask me about his technical skills, projects, MCA notes, or how to contact him!`;
    }

    return "I am indexed with knowledge about Nakul's resume, technical skills, projects (including AXON AI), and his MCA notes & question papers. Ask me anything specific about Nakul or select one of the quick prompts below!";
  };

  const appendAxonMessage = (sender, text) => {
    if (!axonBody) return;
    const msgDiv = document.createElement("div");
    msgDiv.className = `axon-msg ${sender}`;

    const bubble = document.createElement("div");
    bubble.className = "axon-bubble";
    bubble.textContent = text;
    bubble.style.whiteSpace = "pre-wrap";

    msgDiv.appendChild(bubble);
    axonBody.appendChild(msgDiv);
    axonBody.scrollTop = axonBody.scrollHeight;
  };

  if (axonForm && axonInput) {
    axonForm.addEventListener("submit", e => {
      e.preventDefault();
      const userText = axonInput.value.trim();
      if (!userText) return;

      appendAxonMessage("user", userText);
      axonInput.value = "";

      // Simulate intelligent RAG retrieval
      setTimeout(() => {
        const reply = getRagResponse(userText);
        appendAxonMessage("bot", reply);
      }, 400);
    });
  }

  // Quick prompt buttons
  document.querySelectorAll(".axon-prompt-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const promptText = btn.dataset.prompt;
      if (promptText) {
        appendAxonMessage("user", promptText);
        setTimeout(() => {
          const reply = getRagResponse(promptText);
          appendAxonMessage("bot", reply);
        }, 350);
      }
    });
  });

  // Active Link on Scroll (IntersectionObserver)
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.forEach(section => observer.observe(section));

  // Contact Form Submission Handling
  const contactForm = document.getElementById("contactForm");
  const successAlert = document.getElementById("contactSuccessAlert");

  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();

      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !message) {
        alert("Please fill in all required fields.");
        return;
      }

      const subject = document.getElementById("senderSubject").value.trim() || "Portfolio inquiry";
      const body = 'Name: '+name+'\nEmail: '+email+'\n\n'+message;
      window.location.href = 'mailto:guptanakul2004@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
      if (successAlert) {
        successAlert.textContent = "Your email app should open with the draft. Please send it there; nothing has been sent yet.";
        successAlert.style.display = "block";
      }
    });
  }

  // Dynamic Copyright Year
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });
});
