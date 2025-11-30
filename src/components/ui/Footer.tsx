import React from 'react';

interface FooterLink {
  href: string;
  text: string;
  icon?: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

interface FooterProps {
  sections?: FooterSection[];
  copyrightText?: string;
  copyrightYear?: number;
  className?: string;
}

const defaultSections: FooterSection[] = [];

const Footer: React.FC<FooterProps> = ({ 
  sections = defaultSections,
  copyrightText = "Institute of Certified Public Accountants of Uganda",
  copyrightYear = new Date().getFullYear(),
  className = ""
}) => {
  return (
    <footer className={`w-full bg-gray-50 border-t border-gray-200 mt-auto ${className}`}>
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {sections.map((section, idx) => (
            <div key={idx}>
              <h3 className="font-semibold text-gray-900 mb-3">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a 
                      href={link.href} 
                      className="text-gray-600 hover:text-blue-600 transition-colors text-sm"
                    >
                      {link.icon && <span className="mr-2">{link.icon}</span>}
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-200 pt-6">
          <p className="text-center text-sm text-gray-600">
            © {copyrightYear} {copyrightText}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;