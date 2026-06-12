import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Rocket, Users, Award, Download, MapPin, Briefcase } from 'lucide-react';

function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: Code, value: '3+', label: 'Ans d\'expérience', color: 'teal' },
    { icon: Rocket, value: '20+', label: 'Projets complétés', color: 'cyan' },
    { icon: Users, value: '15+', label: 'Clients satisfaits', color: 'blue' },
    { icon: Award, value: '100%', label: 'Satisfaction', color: 'green' }
  ];

  const highlights = [
    {
      title: "Passion pour le Code",
      description: "Je suis passionné par la création de solutions élégantes et performantes qui résolvent de vrais problèmes.",
      emoji: "💻"
    },
    {
      title: "Apprentissage Continu",
      description: "Toujours à jour avec les dernières technologies et best practices du développement web moderne.",
      emoji: "📚"
    },
    {
      title: "Collaboration",
      description: "J'aime travailler en équipe et partager mes connaissances pour faire grandir les projets ensemble.",
      emoji: "🤝"
    },
    {
      title: "Résultats Mesurables",
      description: "Focus sur la performance, la scalabilité et l'expérience utilisateur pour des résultats concrets.",
      emoji: "📈"
    }
  ];

  return (
    <section id="a-propos" className="py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
            À propos de moi
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Left Column - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-teal-500/30 transition-all duration-300 sticky top-24">
              {/* Photo de profil */}
              <div className="relative mb-6">
                <div className="relative w-48 h-48 mx-auto">
                  {/* Bordure animée */}
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 rounded-2xl animate-gradient bg-[length:200%_200%]" />
                  
                  {/* Container de l'image */}
                  <div className="absolute inset-1 bg-gray-900 rounded-2xl overflow-hidden">
                    <img
                      src="/mora.jpeg" // Remplacez par le chemin de votre image
                      alt="Avimora - Développeur Full Stack"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        // Fallback si l'image n'existe pas
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-6xl font-bold text-white">A</div>';
                      }}
                    />
                  </div>
                </div>

                {/* Badge statut */}
               
              </div>

              {/* Informations */}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Avimora</h3>
                <p className="text-teal-400 font-medium mb-4">Développeur Full Stack</p>
                
                <div className="space-y-2 text-sm text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <MapPin size={16} className="text-teal-400" />
                    <span>Fianarantsoa, Madagascar</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Briefcase size={16} className="text-teal-400" />
                    <span>Freelance / Remote</span>
                  </div>
                </div>
              </div>

              {/* Boutons d'action */}
              <div className="space-y-3">
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-teal-500/50 transition-all flex items-center justify-center gap-2"
                >
                  Me contacter
                </motion.a>
                
                <motion.a
                  href="/CV.pdf"
                  download
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-6 py-3 bg-gray-700/50 text-gray-300 rounded-lg font-medium hover:bg-gray-700 transition-all flex items-center justify-center gap-2 border border-gray-600"
                >
                  <Download size={18} />
                  Télécharger CV
                </motion.a>
              </div>

              {/* Skills quick preview */}
              <div className="mt-6 pt-6 border-t border-gray-700/50">
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">Stack principal</p>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Next.js', 'Node.js', 'NestJS', 'Tailwind'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-teal-500/10 border border-teal-500/20 text-teal-400 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Middle & Right Columns - Description & Highlights */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-teal-500/30 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white mb-4">Mon Parcours</h3>
                
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    Développeur Full Stack passionné avec plus de 3 ans d'expérience dans la création 
                    d'applications web modernes et performantes. Ma spécialité : transformer des idées 
                    complexes en produits digitaux intuitifs et scalables.
                  </p>
                  
                  <p>
                    Mon expertise couvre l'ensemble du stack de développement, du frontend avec React 
                    et Next.js au backend avec NestJS et Express, en passant par les bases de données 
                    et le déploiement cloud.
                  </p>

                  <p>
                    Je crois fermement au clean code, aux tests automatisés et à l'amélioration continue. 
                    Chaque projet est une opportunité d'apprendre et de repousser mes limites techniques.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Highlights Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid md:grid-cols-2 gap-4"
            >
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:border-teal-500/30 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl group-hover:scale-110 transition-transform">
                      {highlight.emoji}
                    </span>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-2 group-hover:text-teal-400 transition-colors">
                        {highlight.title}
                      </h4>
                      <p className="text-gray-400 text-sm">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 text-center hover:border-teal-500/30 transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-500/10 rounded-lg mb-3 group-hover:bg-teal-500/20 transition-colors">
                  <Icon className="w-6 h-6 text-teal-400" />
                </div>
                <div className="text-3xl font-bold text-teal-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default About;