import { motion } from 'framer-motion';
import { Heart, Code2, Github, Linkedin, Twitter, Mail, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Navigation: [
      { name: 'Accueil', href: '#accueil' },
      { name: 'À propos', href: '#a-propos' },
      { name: 'Compétences', href: '#competences' },
      { name: 'Projets', href: '#projets' }
    ],
    Ressources: [
      { name: 'Blog', href: '#blog' },
      { name: 'Contact', href: '#contact' },
      { name: 'CV', href: personalInfo.resumeUrl },
      { name: 'Mentions légales', href: '#' }
    ]
  };

  const socialLinks = [
    { Icon: Github, href: personalInfo.social.github, label: 'GitHub' },
    { Icon: Linkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
    { Icon: Twitter, href: personalInfo.social.twitter, label: 'Twitter' },
    { Icon: Mail, href: personalInfo.social.email, label: 'Email' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gray-900/50 border-t border-gray-800/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <motion.div 
              className="flex items-center gap-2 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative">
                <Code2 className="w-8 h-8 text-teal-400" />
                <div className="absolute inset-0 blur-xl bg-teal-400/30" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Avimora
              </span>
            </motion.div>
            
            <p className="text-gray-400 mb-4 max-w-md leading-relaxed">
              Développeur Full Stack passionné, créant des expériences web modernes et performantes. 
              Transformons vos idées en réalité digitale.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-gray-800/50 rounded-lg hover:bg-teal-500/20 border border-gray-700 hover:border-teal-500 transition-all duration-300 group"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5 text-gray-400 group-hover:text-teal-400 transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-bold mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-teal-400 transition-colors text-sm inline-block hover:translate-x-1 duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-800/50 pt-8 mb-8">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-white font-bold mb-2">Restez informé</h3>
            <p className="text-gray-400 text-sm mb-4">
              Recevez mes derniers articles et projets directement dans votre boîte mail
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="votre@email.com"
                className="flex-1 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white text-sm focus:border-teal-500 focus:outline-none transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-teal-500/50 transition-all"
              >
                S'abonner
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>© {currentYear} Avimora.   Tous droits réservés.</span>
            <span className="flex items-center gap-1">
            </span>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-400">
            <a href="#" className="hover:text-teal-400 transition-colors">
              Politique de confidentialité
            </a>
            <span>•</span>
            <a href="#" className="hover:text-teal-400 transition-colors">
              Conditions d'utilisation
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 p-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full shadow-lg hover:shadow-teal-500/50 transition-all z-40 group"
        aria-label="Retour en haut"
      >
        <ArrowUp className="w-6 h-6 group-hover:animate-bounce" />
      </motion.button>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-teal-500 to-transparent opacity-50" />
    </footer>
  );
}

export default Footer;