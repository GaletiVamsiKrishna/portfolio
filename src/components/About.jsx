import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Code, Coffee, Heart } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  const highlights = [
    {
      icon: Code,
      title: "5+ Years Experience",
      description: "Building scalable web applications"
    },
    {
      icon: Coffee,
      title: "50+ Projects",
      description: "Successfully delivered to clients"
    },
    {
      icon: Heart,
      title: "Open Source",
      description: "Active contributor to community"
    }
  ];

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Bio */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {siteConfig.bio}
                </p>
                
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mt-6">
                  <MapPin size={18} />
                  <span>{siteConfig.location}</span>
                </div>
              </div>

              {/* Skills Summary */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 mt-8">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  What I Do
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Frontend Development",
                    "Backend Architecture", 
                    "Database Design",
                    "API Development",
                    "DevOps & Deployment",
                    "UI/UX Design"
                  ].map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column - Highlights */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="grid gap-6">
                {highlights.map((highlight, index) => {
                  const Icon = highlight.icon;
                  return (
                    <motion.div
                      key={highlight.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.2, duration: 0.6 }}
                      whileHover={{ scale: 1.02, translateY: -5 }}
                      className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-blue-600 rounded-xl">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            {highlight.title}
                          </h4>
                          <p className="text-gray-600 dark:text-gray-400">
                            {highlight.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Additional Info Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 text-white"
              >
                <h4 className="text-xl font-semibold mb-3">Let's Work Together</h4>
                <p className="text-purple-100 mb-4">
                  I'm always excited to take on new challenges and collaborate on interesting projects.
                </p>
                <motion.button
                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get In Touch
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;