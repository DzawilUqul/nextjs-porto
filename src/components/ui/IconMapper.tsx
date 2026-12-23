import { IconType } from "react-icons";
// Simple Icons (si)
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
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
  SiKeras,
  SiOnnx,
  SiOpencv,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiStreamlit,
  SiFastapi,
  SiGooglecolab,
  SiHuggingface,
  SiN8N,
  SiSqlite,
  SiGoogle,
  // Enterprise / platform stack
  SiSalesforce,
  SiGooglesheets,
  SiGooglecloud,
  SiCloudflareworkers,
  SiVite,
  SiOpenai,
  SiGmail,
  SiNginx,
  SiPrisma,
  SiShopify,
  SiGoogleanalytics,
  SiGoogleads,
  SiNvidia,
} from "react-icons/si";
// Font Awesome (fa)
import {
  FaCamera,
  FaChartLine,
  FaLaptopCode,
  FaAws,
  FaBrain,
  FaRobot,
  FaCode,
  FaComments,
  FaDatabase,
  // Enterprise / platform stack
  FaFilePdf,
  FaFileExcel,
  FaBell,
  FaEnvelope,
  FaShieldAlt,
  FaLock,
  FaSync,
  FaServer,
  FaNetworkWired,
  FaLayerGroup,
  FaQrcode,
  FaTags,
  FaIndustry,
  FaUsers,
  FaCalendarCheck,
  FaSearch,
  FaGlobe,
  FaCubes,
  FaClipboardCheck,
} from "react-icons/fa";
import { FiCode } from "react-icons/fi";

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
  SiKeras,
  SiOnnx,
  SiOpencv,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiStreamlit,
  SiFastapi,
  SiGooglecolab,
  SiHuggingface,
  SiN8N,
  SiSqlite,
  SiGoogle,
  // Enterprise / platform stack
  SiSalesforce,
  SiGooglesheets,
  SiGooglecloud,
  SiCloudflareworkers,
  SiVite,
  SiOpenai,
  SiGmail,
  SiNginx,
  SiPrisma,
  SiShopify,
  SiGoogleanalytics,
  SiGoogleads,
  SiNvidia,
  // Font Awesome
  FaCamera,
  FaChartLine,
  FaLaptopCode,
  FaAws,
  FaBrain,
  FaRobot,
  FaCode,
  FaComments,
  FaDatabase,
  // Enterprise / platform stack
  FaFilePdf,
  FaFileExcel,
  FaBell,
  FaEnvelope,
  FaShieldAlt,
  FaLock,
  FaSync,
  FaServer,
  FaNetworkWired,
  FaLayerGroup,
  FaQrcode,
  FaTags,
  FaIndustry,
  FaUsers,
  FaCalendarCheck,
  FaSearch,
  FaGlobe,
  FaCubes,
  FaClipboardCheck,
};

/** Icon names offered in the admin. */
export const iconNames = Object.keys(iconMap).sort();

interface IconMapperProps {
  name: string;
  size?: number;
  className?: string;
}

/**
 * Resolves a string icon name (e.g. "SiReact") to the actual
 * react-icons component and renders it.
 * Falls back to a generic FiCode icon for unknown names.
 */
export default function IconMapper({ name, size = 16, className }: IconMapperProps) {
  const Icon = iconMap[name];
  if (!Icon) {
    return <FiCode size={size} className={className} aria-hidden="true" />;
  }
  return <Icon size={size} className={className} aria-hidden="true" />;
}
