import type { IconType } from "react-icons";
import {
  FaMicrochip,
  FaCode,
  FaBolt,
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaPython,
  FaSolarPanel,
  FaScrewdriverWrench,
  FaGraduationCap,
} from "react-icons/fa6";

export const profile = {
  name: "Pritam Pattar",
  initials: "PP",
  role: "Electronics & Communication Engineer",
  taglines: [
    "IoT Developer",
    "Electronics Engineer",
    "Renewable Energy Innovator",
    "Problem Solver",
    "Tech Enthusiast",
  ],
  intro:
    "IoT Developer • Renewable Energy Innovator",
  description:
    "Building intelligent systems and sustainable solutions.",
  bio: "I am an Electronics and Communication Engineering student focused on IoT systems, embedded electronics, renewable energy technologies and innovative engineering solutions. I love turning ideas into working prototypes that make everyday life smarter and greener.",
  avatar: "/images/profile.jpeg",
  email: "pritam.pattar@example.com",
  location: "Karnataka, India",
};

export const stats = [
  { label: "Projects", value: 10, suffix: "+" },
  { label: "Skills", value: 15, suffix: "+" },
  { label: "Certificates", value: 5, suffix: "+" },
  { label: "Passion", value: 100, suffix: "%" },
];

export const education = [
  {
    title: "SSLC",
    period: "Completed",
    description: "Foundation in science and mathematics that sparked an interest in electronics.",
    active: false,
  },
  {
    title: "PUC (Science)",
    period: "Completed",
    description: "Specialized in Physics, Chemistry and Mathematics, building the base for engineering.",
    active: false,
  },
  {
    title: "VTU Engineering",
    period: "Currently Pursuing",
    description: "B.E. in Electronics & Communication Engineering, focused on IoT and embedded systems.",
    active: true,
  },
];

export type Skill = {
  icon: IconType;
  title: string;
  description: string;
  tags: string[];
};

export const skills: Skill[] = [
  {
    icon: FaMicrochip,
    title: "IoT & Embedded Systems",
    description: "Designing connected devices and embedded hardware.",
    tags: ["ESP32", "Arduino", "Raspberry Pi", "Sensors"],
  },
  {
    icon: FaCode,
    title: "Programming",
    description: "Writing firmware, scripts and interfaces.",
    tags: ["C", "Python", "JavaScript", "Embedded C"],
  },
  {
    icon: FaBolt,
    title: "Renewable Energy",
    description: "Harvesting and managing sustainable power.",
    tags: ["Piezoelectric Systems", "Energy Harvesting", "Solar Basics"],
  },
  {
    icon: FaScrewdriverWrench,
    title: "Tools & Platforms",
    description: "Everyday tools for building and shipping projects.",
    tags: ["Git", "VS Code", "Arduino IDE", "Proteus"],
  },
];

export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "ecostep",
    title: "EcoStep",
    tagline: "Footstep Powered Energy Generation System",
    description:
      "Footstep-powered energy generation system using piezoelectric technology to convert human movement into electrical energy. Designed to harvest ambient kinetic energy in high-footfall areas.",
    image: "/images/ecostep.jpg",
    tech: ["Arduino", "Piezo Sensors", "Energy Harvesting", "Renewable Energy"],
  },
  {
    id: "aqi",
    title: "Air Pollution Monitor",
    tagline: "ESP32 AQI Monitoring System",
    description:
      "IoT-based air quality monitoring system with real-time AQI detection using ESP32 and MQ135 sensors, with live data readouts for tracking pollution levels.",
    image: "/images/pollution.jpg",
    tech: ["ESP32", "MQ135", "IoT", "AQI Monitoring"],
  },
  {
    id: "piezo",
    title: "Piezoelectric Tiles",
    tagline: "Smart Energy Harvesting Flooring",
    description:
      "Smart flooring solution capable of harvesting energy from footsteps and converting it into usable power, aimed at sustainable infrastructure for public spaces.",
    image: "/images/piezo.jpg",
    tech: ["Piezoelectric Technology", "Energy Harvesting", "Smart Infrastructure"],
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  description: string;
  icon: IconType;
};

export const certificates: Certificate[] = [
  {
    title: "IoT Workshop",
    issuer: "Hands-on Training",
    description: "Completed an intensive workshop covering IoT fundamentals, sensor integration and ESP32-based prototyping.",
    icon: FaMicrochip,
  },
  {
    title: "Python Certification",
    issuer: "Programming Course",
    description: "Certified in Python programming fundamentals, covering data structures, automation and scripting.",
    icon: FaPython,
  },
  {
    title: "Renewable Energy",
    issuer: "Technology Course",
    description: "Studied renewable energy systems with a focus on piezoelectric and solar energy harvesting techniques.",
    icon: FaSolarPanel,
  },
  {
    title: "VTU Engineering",
    issuer: "In Progress",
    description: "Pursuing a Bachelor of Engineering in Electronics & Communication, building strong fundamentals across the curriculum.",
    icon: FaGraduationCap,
  },
];

export type Social = {
  name: string;
  icon: IconType;
  url: string;
  description: string;
};

export const socials: Social[] = [
  {
    name: "GitHub",
    icon: FaGithub,
    url: "#",
    description: "Projects & Source Code",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    url: "#",
    description: "Professional Profile",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    url: "#",
    description: "Updates & Creativity",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];
