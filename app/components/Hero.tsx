'use client'

import { motion, easeOut } from 'framer-motion'
import { ArrowDown, Download, Mail, MapPin } from 'lucide-react'
import Link from 'next/link'
import { personalInfo, stats } from '@/lib/constants'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easeOut },
    },
  }

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-tech-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-tech-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Text Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="inline-block px-4 py-2 glass rounded-full text-tech-primary text-sm font-mono border border-tech-primary/30">
              Available for work
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Hi, I'm{' '}
              <span className="gradient-text">
                {personalInfo.name}
              </span>
            </h1>

            <h2 className="text-2xl md:text-3xl text-gray-400 font-mono">
              {personalInfo.title}
            </h2>

            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
              {personalInfo.bio}
            </p>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 hover:text-tech-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                {personalInfo.email}
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {personalInfo.location}
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#contact" className="btn btn-primary">
                Get in Touch
              </a>
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn btn-secondary"
              >
                <Download className="w-5 h-5" />
                Resume
              </a>
            </div>
          </motion.div>

          {/* Stats & Visual */}
          <motion.div variants={itemVariants} className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="glass rounded-xl p-6 text-center transition-all"
                >
                  <div className="text-4xl font-bold font-mono gradient-text mb-2">
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Tech Stack Preview */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4 text-white">Core Skills</h3>
              <div className="flex flex-wrap gap-2">
                {['SQL', 'Python', 'Tableau', 'Power BI', 'Excel', 'Agile'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-tech-surface border border-tech-border/50 rounded-full text-sm text-gray-300 hover:border-tech-primary transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <a
            href="#projects"
            className="flex flex-col items-center gap-2 text-gray-400 hover:text-tech-primary transition-colors group"
          >
            <span className="text-sm font-mono">Scroll Down</span>
            <ArrowDown className="w-6 h-6 animate-bounce group-hover:text-tech-primary" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
