"use client";

import { IconType } from "react-icons";
// Simple Icons (si)
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiUnity,
  SiSharp,
  SiPython,
  SiFramer,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiGit,
  SiTensorflow,
  SiPytorch,
  SiDocker,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiBlender,
} from "react-icons/si";
// Font Awesome (fa)
import {
  FaGamepad,
  FaCamera,
  FaChartLine,
  FaLaptopCode,
  FaAws,
  FaBrain,
  FaRobot,
  FaCode,
} from "react-icons/fa";
// Lucide fallback
import { Code2 } from "lucide-react";

/**
 * Registry of icon-name → react-icons component.
 * Add new entries here as needed — no other file needs to change.
 */
const iconMap: Record<string, IconType> = {
  // Simple Icons
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiUnity,
  SiSharp,
  SiPython,
  SiFramer,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiGit,
  SiTensorflow,
  SiPytorch,
  SiDocker,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiBlender,
  // Font Awesome
  FaGamepad,
  FaCamera,
  FaChartLine,
  FaLaptopCode,
  FaAws,
  FaBrain,
  FaRobot,
  FaCode,
};

interface IconMapperProps {
  name: string;
  size?: number;
  className?: string;
}

/**
 * Resolves a string icon name (e.g. "SiReact") to the actual
 * react-icons component and renders it.
 * Falls back to a generic Code2 icon for unknown names.
 */
export default function IconMapper({ name, size = 16, className }: IconMapperProps) {
  const Icon = iconMap[name];
  if (!Icon) {
    return <Code2 size={size} className={className} />;
  }
  return <Icon size={size} className={className} />;
}
