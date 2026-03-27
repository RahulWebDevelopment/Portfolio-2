'use client'

import { motion, easeOut } from 'framer-motion'
import { skills } from '@/lib/constants'

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const categoryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="skills" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="gradient-text">Skills</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Technologies and tools I work with to bring ideas to life.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-8"
      >
        {Object.entries(skills).map(([category, skillList]) => (
          <motion.div
            key={category}
            variants={categoryVariants}
            className="glass rounded-xl p-6"
          >
            <h3 className="text-xl font-bold text-tech-primary mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-tech-primary animate-pulse" />
              {category}
            </h3>

            <div className="space-y-4">
              {skillList.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 text-sm font-medium">
                      {skill.name}
                    </span>
                    <span className="text-tech-primary text-sm font-mono">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 bg-tech-surface rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1,
                        delay: index * 0.1,
                        ease: easeOut,
                      }}
                      className="h-full bg-gradient-to-r from-tech-primary to-tech-secondary rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
