import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
export function ContactSection() {
  const [formStatus, setFormStatus] = useState<
    'idle' | 'submitting' | 'success'>(
    'idle');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };
  return (
    <section id="contact" className="section-padding bg-soft-bg">
      <div className="text-center mb-16">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}>
          
          <h2 className="text-3xl md:text-4xl font-bold heading-underline-center mb-4">
            Get in Touch
          </h2>
          <p className="text-body/70 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Reach out to our
            admissions team.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.div
          initial={{
            opacity: 0,
            x: -30
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}
          className="bg-white rounded-3xl p-8 shadow-sm border border-blue-50">
          
          <h3 className="text-2xl font-bold text-primary mb-6">
            Send us a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-body/80 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  placeholder="John Doe" />
                
              </div>
              <div>
                <label className="block text-sm font-bold text-body/80 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  placeholder="+254 7XX XXX XXX" />
                
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-body/80 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  placeholder="john@example.com" />
                
              </div>
              <div>
                <label className="block text-sm font-bold text-body/80 mb-1">
                  Child's Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  placeholder="Jane Doe" />
                
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-body/80 mb-1">
                Grade Applying For
              </label>
              <select className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none">
                <option value="">Select a Grade</option>
                <option value="playgroup">Playgroup</option>
                <option value="pp1">PP1</option>
                <option value="pp2">PP2</option>
                <option value="grade1-3">Lower Primary (Grade 1-3)</option>
                <option value="grade4-6">Upper Primary (Grade 4-6)</option>
                <option value="jss">Junior Secondary</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-body/80 mb-1">
                Message
              </label>
              <textarea
                required
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                placeholder="How can we help you?">
              </textarea>
            </div>

            <button
              type="submit"
              disabled={formStatus !== 'idle'}
              className="w-full bg-coral text-white py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
              
              {formStatus === 'idle' &&
              <>
                  <Send className="w-5 h-5" /> Send Message
                </>
              }
              {formStatus === 'submitting' && 'Sending...'}
              {formStatus === 'success' && 'Message Sent!'}
            </button>
          </form>
        </motion.div>

        {/* Info Panel */}
        <motion.div
          initial={{
            opacity: 0,
            x: 30
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}
          className="flex flex-col gap-8">
          
          <div className="bg-primary text-white rounded-3xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-secondary mb-6">
              Contact Information
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Address</h4>
                  <p className="text-white/80">
                    Neema Asubwe Academy
                    <br />
                    [Street/Estate], Kisumu, Kenya
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone</h4>
                  <p className="text-white/80">+254 7XX XXX XXX</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email</h4>
                  <p className="text-white/80">info@neemaasubweacademy.ac.ke</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full">
                  <Clock className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Office Hours</h4>
                  <p className="text-white/80">
                    Mon – Fri: 8:00am – 5:00pm
                    <br />
                    Sat: 8:00am – 12:00pm
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white rounded-3xl p-2 shadow-sm border border-blue-50 h-64 relative overflow-hidden group">
            <div className="absolute inset-0 bg-blue-50 flex flex-col items-center justify-center">
              <MapPin className="w-12 h-12 text-primary/40 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-primary/60 font-bold">Kisumu, Kenya</span>
              <span className="text-sm text-primary/40">
                Interactive Map Placeholder
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}