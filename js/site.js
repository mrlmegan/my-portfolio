// links and the about. edit here, not in each page
export const SITE = {
  name: "Megan Ulambayar",
  email: "meganulambayar@gmail.com",
  linkedin: "https://www.linkedin.com/in/megan-ulambayar/",
  github: "https://github.com/mrlmegan",
  repo: "https://github.com/mrlmegan/my-portfolio",
  resume: "assets/Megan_Ulambayar_Resume.pdf",
};


// what the notebook opens: the words, then education and skills beside them
export const ME = {
  title: "About",
  paragraphs: [
    "I have a habit of getting interested in something and taking it a little too far. A passing curiosity turns into a project, a new skill, or a whole evening spent working out how a thing works. That habit took me from making yearbooks and running a student media program to building websites, studying computer science, and caring far too much about the spacing on a page.",
    "These days I sit somewhere between code and design, plus whatever has caught my attention that week. I like things with character, ideas with a bit of weirdness in them, and work you can tell someone cared about.",
  ],
  education: [
    ["B.S. Computer Science", "UMass Amherst, 2025–2029"],
  ],
  skills: [
    ["Code", "JavaScript, HTML/CSS, Python, Java, C++"],
    ["Frontend", "React, Vite, Electron, Three.js"],
    ["Design", "Figma, Canva, Editorial layout"],
    ["Media", "CapCut, DaVinci Resolve, Mailchimp"],
  ],
};

// the four doodles under the work list each open a short page on the stage.
// every page has one line and one way out
export const PAGES = {
  email: {
    title: "Email",
    line: "For work, questions, or just to say hi.",
    big: "meganulambayar@gmail.com",
    buttons: [
      { label: "Copy address", copy: "meganulambayar@gmail.com" },
      { label: "Write an email", href: "mailto:meganulambayar@gmail.com" },
    ],
  },
  linkedin: {
    title: "LinkedIn",
    line: "The formal version: where I've worked, where I study, and what I'm up to.",
    big: "in/megan-ulambayar",
    buttons: [{ label: "Open LinkedIn", href: "https://www.linkedin.com/in/megan-ulambayar/" }],
  },
  github: {
    title: "GitHub",
    line: "Where my code lives.",
    big: "@mrlmegan",
    buttons: [{ label: "Open GitHub", href: "https://github.com/mrlmegan" }],
  },
};

// the résumé, on the site (the PDF is one click away)
export const RESUME = {
  pdf: "assets/Megan_Ulambayar_Resume.pdf",
  line: "Computer science student (class of 2029) working where engineering meets design. I design it, then I build it.",
  experience: [
    {
      role: "Freelance Web Developer", where: "ООО «Мэнкай» (Menkai) · Novosibirsk (remote)", when: "Apr – Jun 2024 · 2026",
      points: [
        "Built the company's first website in HTML, CSS and vanilla JavaScript, live from 2024 to 2026",
        "Designed a concept redesign in Figma and rebuilt it in React 19 and Vite: one data-driven template and one JSON catalog in place of eight hand-copied pages",
        "Wrote a script to migrate every model out of the old HTML tables, and an image pipeline that cut its 44 images from 70 MB to 3.7 MB",
      ],
    },
    {
      role: "Marketing Graphic Designer", where: "A+ Gutter & Window Cleaning · Kamloops, BC (remote)", when: "May 2026 – now",
      points: [
        "Produce short-form reels from concept to upload; the top reel reached 4,000+ views",
        "Design newsletters, posters and print pieces; one poster reached 1,000 views in 3 hours with no paid promotion",
      ],
    },
    {
      role: "Social Media Coordinator", where: "UMass Design · Amherst, MA", when: "Oct 2026 – now",
      points: [
        "Design event graphics in Figma and adapt each for Instagram, LinkedIn, Discord and campus screens",
        "Promoted 3 events this semester and write weekly Mailchimp newsletters",
      ],
    },
    {
      role: "Co-President, Digital Media Club", where: "American School of Ulaanbaatar · Mongolia", when: "Sep 2023 – Jun 2025",
      points: [
        "Grew the school's YouTube, TikTok and Instagram by 2,000+ combined followers",
        "Led a 20-person team, then co-taught the digital media class (24 students); yearbook editor-in-chief twice",
      ],
    },
  ],
  projects: [
    {
      role: "The Little Desk", where: "Electron, React, Three.js, TypeScript", when: "Dec 2026",
      points: [
        "A desktop study planner, free on itch.io, that plans your week around free time and learns how long tasks really take",
        "Its interface is an interactive 3D pixel-art room built in Three.js; three versions to get there",
      ],
    },
  ],
  education: [
    { what: "B.S. Computer Science", where: "University of Massachusetts Amherst", when: "Expected May 2029" },
  ],
  honors: [
    { what: "Silver Award, Cambridge re:think Essay Competition", where: "Top 0.25% of entrants", when: "Apr 2025" },
  ],
  skills: [
    ["Languages", "JavaScript, TypeScript, Python, Java, C++, HTML, CSS"],
    ["Frameworks", "React, React Native, Electron, Three.js, Vite, Node.js"],
    ["Tools", "Git, GitHub, VS Code, IntelliJ, Figma, Notion"],
    ["Media", "Canva, CapCut, DaVinci Resolve, Mailchimp, Meta Business Suite"],
  ],
};
