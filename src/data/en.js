export const PORTFOLIO_DATA_EN = {
  name: "Marcus Fichtinger",
  titles: ["Frontend Development", "UI/UX", "Backend Development", "Game Development"],
  about: "I am a passionate developer who loves to create and build cool stuff.",
  socials: {
    github: "https://github.com/marcfichtl"
  },
  skills: [
    // Frontend
    { name: "HTML", category: "frontend" },
    { name: "CSS", category: "frontend" },
    { name: "JavaScript", category: "frontend" },
    { name: "React / Next.js", category: "frontend" },
    { name: "Tailwind CSS", category: "frontend" },
    { name: "Kotlin", category: "frontend" },
    { name: "Android SDK", category: "frontend" },
    { name: "Jetpack Compose", category: "frontend" },
    // Backend
    { name: "Room DB / SQL", category: "backend" },
    // Tools
    { name: "C#", category: "tools" },
    { name: "Unity", category: "tools" },
    { name: "UI/UX Design & Figma", category: "tools" },
    { name: "Git & GitHub", category: "tools" },
    { name: "AI / Agents", category: "tools" },
    { name: "Linux", category: "tools" }
  ],
  experience: [
    {
      role: "Intern Software Developer",
      company: "FalkeMedia GmbH",
      duration: "Sept 2025 - Nov 2025",
      description: "Mandatory Internship for University. Assisted in automation projects, web development projects, low-code tools and optimizing workflows.",
      website: "https://falkemedia.at"
    },
    {
      role: "Civil Servant",
      company: "Tagesstätte St. Pölten",
      duration: "Sept 2022 - July 2023",
      description: "Completed mandatory civil service.",
      website: "https://www.dietagesstaette.at"
    },
    {
      role: "IT Intern",
      company: "Schmied & Fellmann",
      duration: "August 2018",
      description: "Completed an IT internship, assisting with hardware diagnostics, network troubleshooting, and local software configurations.",
      website: "https://www.schmied-fellmann.at"
    }
  ],
  education: [
    {
      role: "Bachelor Creative Computing",
      company: "University of Applied Sciences St. Pölten",
      duration: "2023 - Today",
      description: "Studying Creative Computing with focus on software development, game development, and user experience design.",
      website: "https://www.ustp.at"
    },
    {
      role: "High School Diploma",
      company: "HTL St. Pölten",
      duration: "2017 - 2022",
      description: "High school diploma (Matura) from HTL St. Pölten in the Department of Electronics and Technical Informatics, specializing in Embedded Systems.",
      website: "https://www.htlstp.ac.at"
    }
  ],
  projects: [
    {
      title: "Deadwood (CCL4)",
      description: "A 3D Unity game developed during CCL4 in the Summer Semester 2025. Implements custom player mechanics, assets, and environments.",
      tags: ["Unity", "C#", "Game Design", "3D Modelling"],
      github: "https://github.com/frvnzz/CCL4",
      image: "/deadwood.png"
    },
    {
      title: "Habit Tracker",
      description: "An Android mobile application designed to make habit building simple, featuring stats trackers, reminders.",
      tags: ["Android", "Kotlin", "Room DB", "Figma"],
      github: "https://github.com/marcfichtl/habittracker",
      website: "https://marcfichtl.github.io/habittracker/",
      image: "/calendaricon.png"
    },
    {
      title: "Pokemon Team Creator",
      description: "A Next.js web application integrating the PokeAPI, enabling users to search, filter, and customize their ultimate team dynamically.",
      tags: ["Next.js", "React", "PokeAPI", "Tailwind CSS"],
      website: "https://pokemonteamcreator-cc231014s-projects.vercel.app/",
      image: "/nextjs.png"
    },
    {
      title: "Purrsistence",
      description: "A gamified habit builder application utilizing Kotlin and Jetpack Compose, allowing users to build better routines and adopt cute virtual cats.",
      tags: ["Kotlin", "Android", "Jetpack Compose", "Figma"],
      github: "https://github.com/frvnzz/purrsistence",
      website: "https://frvnzz.github.io/purrsistence/",
      image: "/purrsistence_logo.svg"
    }
  ],
  ui: {
    nav: {
      about: "About",
      journey: "Journey",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact"
    },
    about: {
      title: "About Me",
      subtitle: "My Background",
      text: "Hi, I'm Marcus and I'm a developer. I originally started out with electronics but somehow ended up here :). I enjoy building cool stuff and playing around with technology to create fun interfaces. I like to code, create and learn new things.",
      connect: "Want to take a look?",
      github_btn: "GitHub Profile"
    },
    hero: {
      greeting: "Hi, I'm",
      badge: "Available for new opportunities",
      view_projects: "View Projects",
      contact_me: "Visit My GitHub"
    },
    timeline: {
      title: "Education & Experience",
      subtitle: "A chronological timeline of my academic background and professional career."
    },
    projects: {
      title: "Featured Projects",
      subtitle: "A selection of tools and applications I have created throughout my education.",
      code: "Code",
      website: "Website"
    },
    skills: {
      title: "Skills & Technologies",
      subtitle: "The core technologies and frameworks utilized across my featured projects."
    },
    contact: {
      title: "Visit my socials",
      subtitle: "Want to explore my work or see what I've been building? Take a look below!",
      discuss_title: "Take a look!",
      discuss_text: "I host all my active projects, codebases, and experiments on GitHub. Feel free to explore my repositories.",
      github_label: "GitHub Profile",
      location_label: "Current Location",
      location_value: "Sankt Pölten, Austria",
      send_btn: "Visit GitHub Profile"
    },
    footer: {
      rights: "All rights reserved."
    }
  }
};
