'use client'

import { motion } from 'framer-motion'
import { Award, Calendar } from 'lucide-react'
import { certifications } from '@/lib/constants'

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="certifications" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="gradient-text">Certifications</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Industry-recognized credentials that validate my expertise.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
      >
        {certifications.map((cert) => (
          <motion.div
            key={cert.id}
            variants={itemVariants}
            className="card group hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 glass rounded-lg border border-tech-border/50 group-hover:border-tech-primary transition-all">
                <Award className="w-6 h-6 text-tech-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-1">
                  {cert.name}
                </h3>
                <p className="text-tech-primary font-medium text-sm mb-2">
                  {cert.issuer}
                </p>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{cert.year}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
