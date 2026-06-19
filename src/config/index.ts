import { TECH_STACK } from "../constant/tech-stack";

/**
 * Configuration
 *
 * Modify the information below to customize your portfolio
 */

export const CONFIG = {
  name: {
    first: "Himanshu",
    last: "Kumar",
  },
  email: "himanshuinfo14@gmail.com",
  role: "MERN Stack Developer | AI Enthusiast",
  location: "Delhi, India",
  socials: {
    github: "https://github.com/Himanshukumarmandal",
    linkedin: "https://www.linkedin.com/in/himanshu-kumar-7089ab234",
    instagram: "https://www.instagram.com/rishav2856",
    youtube: "https://www.youtube.com/channel/UCBUG1x1GTsMVvHHGZG0LYMg",
  },
  quotes: {
    text: "This portfolio was made with heart and soul, pouring passion and creativity into every detail to bring it to life. It&apos;s not just a portfolio, it&apos;s a labor of love.",
    author: "Himanshu",
  },
  techStacks: [
    ...Object.values(TECH_STACK),
    // you can add tech stack one by one if you don't want to use all registered tech stack
    // TECH_STACK.nextjs,
    // TECH_STACK.reactjs,
    // TECH_STACK.tailwindcss,
  ],
  resume: {
    fileName: "Himanshu_resume.pdf",
    downloadUrl: "/files/Himanshu_re_new.pdf",
  },
  projects: [
    {
      title: "Crypto Exchange Platform",
      summary:
        "USDT to INR exchange platform with deposit, withdrawal, KYC verification and admin approval workflow.",
      image: "/projects/Crypto Exchange Platform.png",
      techStack: [
        TECH_STACK.reactjs,
        TECH_STACK.expressjs,
        TECH_STACK.javascript,
        TECH_STACK.nodejs,
        TECH_STACK.mongodb,
      ],
      urls: {
        demo: "https://urbbn-exchange.vercel.app/",
        github: "https://github.com/Himanshukumarmandal/urbbn-exchange",
      },
      category: "Web App",
    },
    {
      title: "CareerCompass Consultancy",
      summary:
        "Admission consultancy platform for B.Ed, D.El.Ed and professional courses with lead management and admin panel.",
      image: "/projects/CareerCompass Consultancy.png",
      techStack: [
        TECH_STACK.reactjs,
        TECH_STACK.javascript,
        TECH_STACK.expressjs,
        TECH_STACK.mongodb,
        TECH_STACK.nodejs,
      ],
      urls: {
        demo: "https://career-compass-lovat-one.vercel.app/",
        github: "https://github.com/Himanshukumarmandal/career-compass",
      },
      category: "Web App",
    },
    {
      title: "3D Portfolio",
      summary:
        "A stunning 3D-themed personal portfolio website built with Next.js, Tailwind CSS, and Framer Motion.",
      image: "/projects/portfolio.png",
      techStack: [
        TECH_STACK.reactjs,
        TECH_STACK.nextjs,
        TECH_STACK.tailwindcss,
        TECH_STACK.typescript,
      ],
      urls: {
        demo: "https://3d-portfolio.derikn.com",
        figma:
          "https://www.figma.com/design/TYBBBbA5cvBN4QU70hNxvr/3D-PORTFOLIO?node-id=307-16&t=1mhoto9IrOWXBn4O-1",
      },
      category: "Web App",
    },
    {
      title: "Portfolio Website 4",
      summary:
        "A personal portfolio website to showcase my projects and skills, built with Next.js and Tailwind CSS.",
      image: "/projects/3d-portfolio.webp",
      techStack: [
        TECH_STACK.reactjs,
        TECH_STACK.nextjs,
        TECH_STACK.tailwindcss,
        TECH_STACK.typescript,
      ],
      urls: {
        github: "https://github.com/Deri-Kurniawan/3d-portfolio",
        figma:
          "https://www.figma.com/design/TYBBBbA5cvBN4QU70hNxvr/3D-PORTFOLIO?node-id=307-16&t=1mhoto9IrOWXBn4O-1",
      },
      category: "Web App",
    },
    {
      title: "Portfolio Website 5",
      summary:
        "A personal portfolio website to showcase my projects and skills, built with Next.js and Tailwind CSS.",
      image: "/projects/3d-portfolio.webp",
      techStack: [
        TECH_STACK.reactjs,
        TECH_STACK.nextjs,
        TECH_STACK.tailwindcss,
        TECH_STACK.typescript,
      ],
      urls: {
        github: "https://github.com/Deri-Kurniawan/3d-portfolio",
      },
      category: "Web App",
    },
    {
      title: "Portfolio Website 6",
      summary:
        "A personal portfolio website to showcase my projects and skills, built with Next.js and Tailwind CSS.",
      image: "/projects/3d-portfolio.webp",
      techStack: [
        TECH_STACK.reactjs,
        TECH_STACK.nextjs,
        TECH_STACK.tailwindcss,
        TECH_STACK.typescript,
      ],
      urls: {
        figma:
          "https://www.figma.com/design/TYBBBbA5cvBN4QU70hNxvr/3D-PORTFOLIO?node-id=307-16&t=1mhoto9IrOWXBn4O-1",
      },
      category: "Web App",
    },
  ],
} satisfies Config;
