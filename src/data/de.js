export const PORTFOLIO_DATA_DE = {
  name: "Marcus Fichtinger",
  titles: ["Frontend-Entwicklung", "UI/UX", "Backend-Entwicklung", "Spieleentwicklung"],
  about: "Ich bin ein leidenschaftlicher Entwickler, der es liebt, coole Dinge zu entwerfen und zu bauen.",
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
      role: "Software-Entwickler Praktikant",
      company: "FalkeMedia GmbH",
      duration: "Sept. 2025 - Nov. 2025",
      description: "Pflichtpraktikum für die Universität für Angewandte Wissenschaften. Unterstützung bei Automatisierungsprojekten, Webentwicklungsprojekten, Low-Code-Tools und Workflow-Optimierung.",
      website: "https://falkemedia.at"
    },
    {
      role: "Zivildiener",
      company: "Tagesstätte St. Pölten",
      duration: "Sept. 2022 - Juli 2023",
      description: "Ableistung des ordentlichen Zivildienstes.",
      website: "https://www.dietagesstaette.at"
    },
    {
      role: "IT-Praktikant",
      company: "Schmied & Fellmann",
      duration: "August 2018",
      description: "Absolvierung eines IT-Praktikums, Unterstützung bei Hardware-Diagnose, Netzwerk-Fehlersuche und lokalen Software-Konfigurationen.",
      website: "https://www.schmied-fellmann.at"
    }
  ],
  education: [
    {
      role: "Bachelor Creative Computing",
      company: "Fachhochschule St. Pölten",
      duration: "2023 - Heute",
      description: "Studium Creative Computing mit Schwerpunkt auf Softwareentwicklung, Game Development und User Experience Design.",
      website: "https://www.ustp.at"
    },
    {
      role: "Reife- und Diplomprüfung (Matura)",
      company: "HTL St. Pölten",
      duration: "2017 - 2022",
      description: "Matura an der HTL St. Pölten in der Abteilung Elektronik und Technische Informatik mit dem Ausbildungsschwerpunkt Embedded Systems.",
      website: "https://www.htlstp.ac.at"
    }
  ],
  projects: [
    {
      title: "Deadwood (CCL4)",
      description: "Ein 3D-Unity-Spiel, das im Sommersemester 2025 im Rahmen von CCL4 entwickelt wurde. Implementiert eigene Spielmechaniken, Assets und Umgebungen.",
      tags: ["Unity", "C#", "Game Design", "3D Modelling"],
      github: "https://github.com/frvnzz/CCL4",
      image: "/deadwood.png"
    },
    {
      title: "Habit Tracker",
      description: "Eine mobile Android-Anwendung, die den Aufbau von Gewohnheiten vereinfacht, mit Statistiken und Erinnerungen.",
      tags: ["Android", "Kotlin", "Room DB", "Figma"],
      github: "https://github.com/marcfichtl/habittracker",
      website: "https://marcfichtl.github.io/habittracker/",
      image: "/calendaricon.png"
    },
    {
      title: "Pokemon Team Creator",
      description: "Eine Next.js-Webanwendung mit PokeAPI-Integration, mit der Benutzer ihr ultimatives Team dynamisch suchen, filtern und zusammenstellen können.",
      tags: ["Next.js", "React", "PokeAPI", "Tailwind CSS"],
      website: "https://pokemonteamcreator-cc231014s-projects.vercel.app/",
      image: "/nextjs.png"
    },
    {
      title: "Purrsistence",
      description: "Eine spielerische Gewohnheitstracker-App mit Kotlin und Jetpack Compose, mit der Benutzer bessere Routinen aufbauen und süße virtuelle Katzen adoptieren können.",
      tags: ["Kotlin", "Android", "Jetpack Compose", "Figma"],
      github: "https://github.com/frvnzz/purrsistence",
      website: "https://frvnzz.github.io/purrsistence/",
      image: "/purrsistence_logo.svg"
    }
  ],
  ui: {
    nav: {
      about: "Über mich",
      journey: "Werdegang",
      projects: "Projekte",
      skills: "Fähigkeiten",
      contact: "Kontakt"
    },
    about: {
      title: "Über mich",
      subtitle: "Mein Hintergrund",
      text: "Hallo, ich bin Marcus und ich bin Entwickler. Ursprünglich habe ich mit Elektronik angefangen, bin aber irgendwie hier gelandet :). Es macht mir Spaß, coole Dinge zu bauen und mit Technologie zu experimentieren, um unterhaltsame Interfaces zu gestalten. Ich mag es zu coden, zu kreieren und neue Dinge zu lernen.",
      connect: "Wollen Sie mal reinschauen?",
      github_btn: "GitHub-Profil"
    },
    hero: {
      greeting: "Hallo, ich bin",
      badge: "Offen für neue Möglichkeiten",
      view_projects: "Projekte ansehen",
      contact_me: "Mein GitHub besuchen"
    },
    timeline: {
      title: "Bildung & Berufsweg",
      subtitle: "Ein chronologischer Überblick über meinen akademischen Werdegang und meine berufliche Laufbahn."
    },
    projects: {
      title: "Ausgewählte Projekte",
      subtitle: "Eine Auswahl an Tools und Anwendungen, die ich im Laufe meiner Ausbildung entwickelt habe.",
      code: "Code",
      website: "Webseite"
    },
    skills: {
      title: "Fähigkeiten & Technologien",
      subtitle: "Die Kerntechnologien und Frameworks, die in meinen Projekten zum Einsatz kommen."
    },
    contact: {
      title: "Besuchen Sie meine Socials",
      subtitle: "Möchten Sie meine Arbeiten erkunden oder sehen, was ich gebaut habe? Werfen Sie unten einen Blick darauf!",
      discuss_title: "Werfen Sie einen Blick darauf!",
      discuss_text: "Ich hoste alle meine aktiven Projekte, Codebasen und Experimente auf GitHub. Schauen Sie sich gerne meine Repositories an.",
      github_label: "GitHub-Profil",
      location_label: "Aktueller Standort",
      location_value: "Sankt Pölten, Österreich",
      send_btn: "GitHub-Profil besuchen"
    },
    footer: {
      rights: "Alle Rechte vorbehalten."
    }
  }
};
