'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Calendar, Award, MapPin } from 'lucide-react'
import { education } from '@/lib/constants'

export default function Education() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const formatDate = (dateStr: string) => {
    const [year] = dateStr.split('-')
    return year
  }

  return (
    <section id="education" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="gradient-text">Education</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Academic background and degrees earned.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
      >
        {education.map((edu) => (
          <motion.div
            key={edu.id}
            variants={itemVariants}
            className="card group hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-tech-surface rounded-lg border border-tech-border group-hover:border-tech-primary/50 transition-colors">
                <GraduationCap className="w-6 h-6 text-tech-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-1">
                  {edu.degree}
                </h3>
                <p className="text-tech-primary font-medium">{edu.institution}</p>
                <p className="text-gray-400 text-sm">{edu.field}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
              </span>
              {edu.gpa && (
                <span className="flex items-center gap-1">
                  <Award className="w-4 h-4" />
                  GPA: {edu.gpa}
                </span>
              )}
            </div>

            {edu.highlights && (
              <ul className="space-y-2">
                {edu.highlights.map((highlight, i) => (
                  <li
                    key={i}
                    className="text-sm text-gray-300 flex items-start gap-2"
                  >
                    <span className="text-tech-primary mt-1">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
