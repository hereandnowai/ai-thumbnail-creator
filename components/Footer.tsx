import React from 'react';
import { GitHubIcon, InstagramIcon, LinkedInIcon, XIcon, YouTubeIcon, BlogIcon } from './icons.tsx';

const socialMedia = {
  blog: "https://hereandnowai.com/blog",
  linkedin: "https://www.linkedin.com/company/hereandnowai/",
  instagram: "https://instagram.com/hereandnow_ai",
  github: "https://github.com/hereandnowai",
  x: "https://x.com/hereandnow_ai",
  youtube: "https://youtube.com/@hereandnow_ai"
};

const SocialLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand-gray-400 hover:text-brand-primary transition-colors">
    {children}
  </a>
);

export const Footer = () => (
  <footer className="bg-brand-gray-900 border-t border-brand-gray-700 py-4 px-6">
    <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4">
      <div className="text-sm text-brand-gray-400">
        <p>Copyright &copy; {new Date().getFullYear()} HERE AND NOW AI. All rights reserved.</p>
        <p>developed by Sarveshwaran [AI Products Engineering Team]</p>
        <p className="mt-1 italic opacity-75">designed with passion for innovation</p>
      </div>
      <div className="flex items-center space-x-4">
          <SocialLink href={socialMedia.blog}><BlogIcon className="w-5 h-5" /></SocialLink>
          <SocialLink href={socialMedia.linkedin}><LinkedInIcon className="w-5 h-5" /></SocialLink>
          <SocialLink href={socialMedia.instagram}><InstagramIcon className="w-5 h-5" /></SocialLink>
          <SocialLink href={socialMedia.github}><GitHubIcon className="w-5 h-5" /></SocialLink>
          <SocialLink href={socialMedia.x}><XIcon className="w-5 h-5" /></SocialLink>
          <SocialLink href={socialMedia.youtube}><YouTubeIcon className="w-5 h-5" /></SocialLink>
      </div>
    </div>
  </footer>
);