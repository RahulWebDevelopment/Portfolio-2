'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, SendHorizontal, CheckCircle } from 'lucide-react'
import { personalInfo } from '@/lib/constants'

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))

    setStatus('success')
    setFormState({ name: '', email: '', subject: '', message: '' })

    // Reset success message after 5 seconds
    setTimeout(() => setStatus('idle'), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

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
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="contact" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="gradient-text">Get in Touch</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Have a project in mind? Let's talk! I'm always open to discussing new opportunities.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
        {/* Contact Info */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:col-span-2 space-y-6"
        >
          <motion.div variants={itemVariants} className="glass rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-tech-surface rounded-lg border border-tech-border">
                  <Mail className="w-5 h-5 text-tech-primary" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-white hover:text-tech-primary transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-tech-surface rounded-lg border border-tech-border">
                  <MapPin className="w-5 h-5 text-tech-primary" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="text-white">{personalInfo.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-tech-surface rounded-lg border border-tech-border">
                  <Phone className="w-5 h-5 text-tech-primary" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Availability</p>
                  <p className="text-green-400">Open for freelance & full-time</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="glass rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Let's Connect</h3>
            <p className="text-gray-400 text-sm mb-4">
              Feel free to reach out through any of these platforms. I typically respond within 24 hours.
            </p>
            <div className="flex flex-wrap gap-2">
              {['LinkedIn', 'GitHub', 'Twitter'].map((platform) => (
                <span
                  key={platform}
                  className="px-4 py-2 bg-tech-surface border border-tech-border rounded-lg text-sm text-gray-300"
                >
                  {platform}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-3"
        >
          <form
            onSubmit={handleSubmit}
            className="glass rounded-xl p-6 md:p-8 space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-300">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  className="input"
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-300">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  className="input"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-gray-300">
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={formState.subject}
                onChange={handleChange}
                className="input"
                placeholder="Project Inquiry / Job Opportunity"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-gray-300">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={formState.message}
                onChange={handleChange}
                rows={6}
                className="input resize-none"
                placeholder="Tell me about your project or opportunity..."
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full btn btn-primary disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'idle' && (
                <>
                  <SendHorizontal className="w-5 h-5" />
                  Send Message
                </>
              )}
              {status === 'submitting' && (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              )}
              {status === 'success' && (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Message Sent!
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
