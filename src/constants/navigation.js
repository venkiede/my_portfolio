import {
  House,
  UserRound,
  Code2,
  Folder,
  BriefcaseBusiness,
  MessageSquareMore,
} from "lucide-react";

export const navigationItems = [
  { id: "home", name: "Home", icon: House, link: "/" },
  { id: "about", name: "About Me", icon: UserRound, link: "/about" },
  { id: "skills", name: "Skills", icon: Code2, link: "/skills" },
  { id: "projects", name: "Projects", icon: Folder, link: "/projects" },
  { id: "experience", name: "Experience", icon: BriefcaseBusiness, link: "/experience" },
  { id: "contact", name: "Let's Connect", icon: MessageSquareMore, link: "/contact" },
];
