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
  FaDatabase,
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
    "Embedded Systems Enthusiast",
  ],
  intro:
    "IoT Developer • Renewable Energy Innovator • Embedded Systems Enthusiast • Problem Solver",
  description:
    "Building intelligent systems and sustainable solutions.",
  bio: "I am an Electronics and Communication Engineering student at SGBIT with a strong passion for innovation, technology, and problem-solving. I am deeply interested in emerging technologies, embedded systems, IoT, and sustainable engineering solutions. I enjoy transforming creative ideas into practical projects that address real-world challenges and create meaningful impact. With a commitment to continuous learning, collaboration, and technical excellence, I constantly seek opportunities to expand my skills, explore new technologies, and contribute to innovative solutions that drive positive change.",
  avatar: "/images/profile.jpeg",
  email: "pritampattar2006@gmail.com",
  location: "Belagavi, Karnataka, India",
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
    title: "B.Tech Electronics & Communication Engineering",
    period: "Currently Pursuing",
    description: "B.E. in Electronics & Communication Engineering, focused on VLSI and embedded systems.",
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
    tags: ["C", "Python", "JavaScript", "DBMS","C++"," Java","HTML/CSS"],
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
    image: "/images/ecostep.png",
    tech: ["Arduino", "Piezo Sensors", "Energy Harvesting", "Renewable Energy"],
  },
  {
    id: "aqi",
    title: "Air Pollution Monitor",
    tagline: "ESP32 AQI Monitoring System",
    description:
      "IoT-based air quality monitoring system with real-time AQI detection using ESP32 and MQ135 sensors, with live data readouts for tracking pollution levels.",
    image: "/images/pollution.png",
    tech: ["ESP32", "MQ135", "IoT", "AQI Monitoring"],
  },
  {
  id: "gesture-automation",
  title: "Gesture-Controlled Home Automation",
  tagline: "Touchless Smart Device Control System",
  description:
    "Developed during the Automation Sprint Hackathon, this project enables touchless control of electrical appliances using hand gestures. Built with Raspberry Pi, OpenCV, relays, and sensors, the system processes real-time camera input to recognize gestures and automate device operations, showcasing the integration of computer vision and smart automation technologies.",
  image: "/images/gestureautomation.jpg",
  tech: ["Raspberry Pi", "OpenCV", "Computer Vision", "Relays", "Automation"],
},
  {
  id: "smart-temp-monitor",
  title: "Smart Temperature Monitoring System",
  tagline: "Real-Time Environmental Monitoring",
  description:
    "Developed an IoT-based temperature monitoring system using ESP modules, Arduino Uno, and temperature sensors for real-time environmental tracking. The system continuously measures temperature, displays live readings, and can be integrated with cloud platforms for remote monitoring and analysis.",
  image: "/images/temperature.jpg",
  tech: ["ESP8266/ESP32", "Arduino Uno", "Temperature Sensors", "IoT"],
},

{
  id: "water-level-monitor",
  title: "Water Level Monitoring System",
  tagline: "Intelligent Water Resource Management",
  description:
    "Designed a smart water level monitoring system using ESP modules, Arduino Uno, and water level sensors to measure tank levels in real time. The solution helps prevent water wastage and overflow by providing continuous monitoring and automated alerts.",
  image: "/images/waterlevel.jpg",
  tech: ["ESP8266/ESP32", "Arduino Uno", "Water Level Sensors", "IoT"],
},

{
  id: "fire-detection-system",
  title: "IoT-Based Fire Detection System",
  tagline: "Smart Safety and Hazard Prevention",
  description:
    "Built an intelligent fire detection system using ESP modules, Arduino Uno, smoke sensors, and temperature sensors. The system detects potential fire hazards in real time and triggers instant alerts, improving safety and enabling faster emergency response.",
  image: "/images/fire.jpg",
  tech: ["ESP8266/ESP32", "Arduino Uno", "Smoke Sensor", "Temperature Sensor"],
},
{
  id: "ev-qun",
  title: "EV-QUN: Secure EV Charging Protection System",
  tagline: "Next-Generation Security for Electric Vehicle Charging",
  description:
    "A NAIN-supported innovation project focused on developing a secure and intelligent EV charging ecosystem. The system integrates RFID authentication, OTP verification, tamper detection, encrypted transactions, and IoT-based monitoring to protect charging stations from unauthorized access, cyber threats, and operational failures while improving user trust and safety.",
  image: "/images/evqun.jpg",
  tech: ["ESP32", "IoT", "RFID", "Embedded Systems", "Cybersecurity", "Smart Charging"],
},
{
  id: "opencv-vision",
  title: "Computer Vision Monitoring System",
  tagline: "AI-Powered Object Detection and Analysis",
  description:
    "Developed a real-time computer vision system using Raspberry Pi, OpenCV, and Python for intelligent object detection and monitoring. The system processes live video streams, identifies objects, and performs image analysis, demonstrating applications in surveillance, automation, and smart monitoring solutions.",
  image: "/images/opencv.jpg",
  tech: ["Raspberry Pi", "OpenCV", "Python", "Computer Vision"],
},
{
  id: "civicvoice",

  title: "Civic Voice",

  tagline: "AI-Powered Smart Grievance Redressal Platform",

  description:
    "Civic Voice is an intelligent digital grievance management platform designed to empower citizens through secure and transparent complaint reporting. The system enables anonymous grievance submission, AI-powered complaint summarization and categorization, voice-based accessibility for regional language users, transparent complaint tracking, and community-driven validation. By leveraging Artificial Intelligence and inclusive digital technologies, the platform enhances accountability, improves response efficiency, and bridges the gap between citizens and governing authorities.",

  image: "/images/civicvoice.jpg",

  tech: [
    "Artificial Intelligence",
    "Machine Learning",
    "Natural Language Processing",
    "Voice Recognition",
    "Complaint Management",
    "Web Development"
  ]
},
];

export type Certificate = {
  title: string;
  issuer: string;
  description: string;
  icon: IconType;
  image?: string;
};

export const certificates: Certificate[] = [
   {
    title: "IoT Workshop",
    issuer: "Hands-on Training",
    description:
      "Completed an intensive workshop covering IoT fundamentals, sensor integration, Arduino Uno, ESP32 programming, wireless communication, and real-world prototyping applications.",
    icon: FaMicrochip,
    image: "/images/certificates/iot-workshop.jpg",
  },
  {
    title: "Data Structures",
    issuer: "Computer Science Course",
    description:
      "Learned core data structures including arrays, linked lists, stacks, queues, trees, and graphs along with their practical applications.",
    icon: FaDatabase,
    image: "/images/certificates/data-structures.jpg",
  },
  {
    title: "Introduction to Programming Using Python",
    issuer: "Programming Certification",
    description:
      "Gained a strong foundation in programming concepts using Python, including variables, loops, functions, file handling, and object-oriented programming basics.",
    icon: FaPython,
    image: "/images/certificates/python-introduction.jpg",
  },
  {
    title: "Programming in C++",
    issuer: "Software Development Course",
    description:
      "Developed proficiency in C++ programming, covering object-oriented concepts, classes, inheritance, polymorphism, and standard library usage.",
    icon: FaCode,
    image: "/images/certificates/cpp-programming.jpg",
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
    url: "https://github.com/pritampattar2006-creator",   // ← paste your GitHub URL here
    description: "Projects & Source Code",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    url: "https://www.linkedin.com/in/pritam-raghavendra-pattar-0229783a5",   // ← paste your LinkedIn URL here
    description: "Professional Profile",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    url: "https://www.instagram.com/pritam_pattar08?igsh=cHgybnhseWJxbTdm",   // ← paste your Instagram URL here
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
