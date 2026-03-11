import { Github, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const quickLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
  ];

  const socialLinks = [
    {
      icon: Github,
      url: "https://github.com/vornvannda",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      url: "https://linkedin.com/in/vornvanda",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      url: "mailto:vornvanda@email.com",
      label: "Email",
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Vorn Vanda</h3>
            <p className="text-sm mb-4">
              Software Development Student passionate about creating beautiful and
              functional web applications. Always eager to learn and take on new
              challenges.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:vornvanda@email.com"
                  className="hover:text-blue-400 transition-colors"
                >
                  vornvanda@email.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+85512345678"
                  className="hover:text-blue-400 transition-colors"
                >
                  +855 12 345 678
                </a>
              </li>
              <li>Phnom Penh, Cambodia</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p className="mb-4 md:mb-0">
              © {new Date().getFullYear()} Vorn Vanda. All rights reserved.
            </p>
            <p className="flex items-center">
              Made with <Heart className="h-4 w-4 text-red-500 mx-1" /> using
              React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}