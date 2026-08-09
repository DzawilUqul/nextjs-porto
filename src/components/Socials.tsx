import Link from 'next/link'
import React from 'react'
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { RiInstagramFill } from 'react-icons/ri'
import type { SocialLink } from '@/types'

const iconMap: Record<string, React.ReactNode> = {
  FaEnvelope: <FaEnvelope />,
  FaGithub: <FaGithub />,
  FaInstagram: <FaInstagram />,
  FaLinkedin: <FaLinkedin />,
  RiInstagramFill: <RiInstagramFill />,
}

interface SocialsProps {
  socials?: SocialLink[]
  containerStyles?: string
  iconStyles?: string
}

const Socials: React.FC<SocialsProps> = ({ socials = [], containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {(socials.length > 0 ? socials : []).map((item, index) => {
        const icon = iconMap[item.icon] ?? <FaGithub />
        return (
          <Link
            href={item.path}
            key={index}
            target={item.path.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className={iconStyles}
            aria-label={`Social link ${index + 1}`}
          >
            <span>{icon}</span>
          </Link>
        );
      })}
    </div>
  );
};

export default Socials;