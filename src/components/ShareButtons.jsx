import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Share2, Twitter, Linkedin, Facebook, Link, Check } from 'lucide-react';

function ShareButtons() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = window.location.href;
  const shareText = "Découvrez le portfolio d'Avimora - Développeur Full Stack";

  const shareLinks = [
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
      color: 'hover:text-[#1DA1F2]'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      color: 'hover:text-[#0A66C2]'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      color: 'hover:text-[#1877F2]'
    }
  ];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="absolute bottom-16 right-0 flex flex-col gap-2 p-2 bg-gray-800/95 backdrop-blur-md border border-gray-700 rounded-xl shadow-lg"
          >
            {shareLinks.map((link) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, x: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-3 px-4 py-2 text-gray-300 ${link.color} transition-colors rounded-lg`}
                >
                  <Icon size={18} />
                  <span className="text-sm whitespace-nowrap">{link.name}</span>
                </motion.a>
              );
            })}
            
            <motion.button
              onClick={copyToClipboard}
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-4 py-2 text-gray-300 hover:text-teal-400 transition-colors rounded-lg"
            >
              {copied ? <Check size={18} /> : <Link size={18} />}
              <span className="text-sm whitespace-nowrap">
                {copied ? 'Copié !' : 'Copier le lien'}
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="p-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full shadow-lg hover:shadow-teal-500/50 transition-all"
      >
        <Share2 size={20} className={isOpen ? 'rotate-180' : ''} style={{ transition: 'transform 0.3s' }} />
      </motion.button>
    </div>
  );
}

export default ShareButtons;