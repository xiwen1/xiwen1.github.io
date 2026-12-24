// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research previews, blogs, and open-source systems.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Curriculum Vitae",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-pyrua-duplex-real-time-voice-control-for-robots-in-motion",
        
          title: 'PyRUA-Duplex: Real-Time Voice Control for Robots in Motion <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "A Skydive-style full-duplex and streaming harness for PyRUA-Coder 1.0 that executes Python statements mid-decode, tracks moving targets, and preempts actions in real time on live voice redirects or workspace hazards.",
        section: "Posts",
        handler: () => {
          
            window.open("https://dagroup-pku.github.io/pyrua-duplex/", "_blank");
          
        },
      },{id: "post-researchboost-agent-ai-that-accelerates-the-research-that-advances-ai",
        
          title: 'ResearchBoost-Agent: AI That Accelerates the Research That Advances AI <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "An open-source autonomous agent that profiles, optimizes, and validates AI training code under frozen judges, accompanied by RSI-Infra Bench, NPU vs. GPU optimization studies, and transfer-law analyses.",
        section: "Posts",
        handler: () => {
          
            window.open("https://ai4ai-for-anything.github.io/blog/", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-i-am-honored-to-have-received-the-national-scholarship-top-1",
          title: 'I am honored to have received the National Scholarship (Top 1%).',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-acm-mm-2023",
          title: 'One paper is accepted by ACM MM 2023.',
          description: "",
          section: "News",},{id: "news-i-am-honored-to-have-received-the-lei-jun-computer-scholarship-top-1",
          title: 'I am honored to have received the Lei Jun Computer Scholarship (Top 1%)....',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-neurips-2024",
          title: 'One paper is accepted by NeurIPS 2024.',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-iccv-2025",
          title: 'One paper is accepted by ICCV 2025.',
          description: "",
          section: "News",},{id: "news-fab-attack-is-accepted-by-acm-mm-2025",
          title: 'FAB-Attack is accepted by ACM MM 2025.',
          description: "",
          section: "News",},{id: "news-i-am-honored-to-have-received-the-didi-scholarship-top-2",
          title: 'I am honored to have received the DiDi Scholarship (Top 2%).',
          description: "",
          section: "News",},{id: "news-mhla-is-accepted-by-iclr-2026",
          title: 'MHLA is accepted by ICLR 2026.',
          description: "",
          section: "News",},{id: "projects-pyrua-duplex",
          title: 'PyRUA-Duplex',
          description: "Real-time full-duplex and streaming voice control for robots in motion (Co-first author, DAGroup, PKU).",
          section: "Projects",handler: () => {
              window.location.href = "/projects/pyrua_duplex/";
            },},{id: "projects-researchboost-agent-rba",
          title: 'ResearchBoost-Agent (RBA)',
          description: "Open-source autonomous agent that profiles, optimizes, and validates AI training code under frozen judges.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/researchboost_agent/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%78%69%77%65%6E.%6B%77%7A%68%61%6E%67@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/xiwen1", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=cFk7BcAAAAAJ", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
