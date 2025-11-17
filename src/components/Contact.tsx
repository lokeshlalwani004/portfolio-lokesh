import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Phone, Download, Send, User, MessageSquare } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Save to database
      const projectId = 'enebmtpjsnsmhzexuzjo';
      const publicAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVuZWJtdHBqc25zbWh6ZXh1empvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMzODA1NDcsImV4cCI6MjA3ODk1NjU0N30.FYgiot9hHz5u4cGFpMVvoVsPMeJc2MUtdbRx-zi-FZA';
      
      // Save to database first
      const dbResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2d208315/contact`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
          }),
        }
      );

      const dbData = await dbResponse.json();

      if (!dbData.success) {
        throw new Error(dbData.error || 'Failed to save message');
      }

      console.log('✅ Message saved to database');

      // Send email using Web3Forms
      try {
        const web3FormsKey = '513ddb71-cd8c-48a5-b588-d3c3a37403c7';
        
        // Send email notification
        if (web3FormsKey) {
          const emailResponse = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
            },
            body: JSON.stringify({
              access_key: web3FormsKey,
              name: formData.name,
              email: formData.email,
              message: formData.message,
              subject: `Portfolio Contact: Message from ${formData.name}`,
              from_name: 'Portfolio Contact Form',
            }),
          });

          const emailData = await emailResponse.json();

          if (emailData.success) {
            console.log('✅ Email sent successfully to lokeshlalwani004@gmail.com');
          } else {
            console.warn('⚠️ Email sending failed:', emailData.message);
          }
        } else {
          console.log('📧 Web3Forms not configured. Get your free key at: https://web3forms.com');
          console.log('Message saved to database - you can view it there!');
        }
      } catch (emailError) {
        console.warn('⚠️ Email error (message still saved):', emailError);
      }

      toast.success('Message sent successfully! I\'ll get back to you soon. ✉️');
      setFormData({ name: '', email: '', message: '' });

    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message. Please try emailing me directly at lokeshlalwani004@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    { 
      icon: Mail, 
      label: 'Email', 
      value: 'lokeshlalwani004@gmail.com',
      href: 'mailto:lokeshlalwani004@gmail.com'
    },
    { 
      icon: Phone, 
      label: 'Phone', 
      value: '8669282464',
      href: 'tel:8669282464'
    },
  ];

  const socials = [
    { 
      icon: Github, 
      label: 'GitHub', 
      href: 'https://github.com/lokeshlalwani004',
      color: '#00ffff'
    },
    { 
      icon: Linkedin, 
      label: 'LinkedIn', 
      href: 'https://www.linkedin.com/in/lokeshlalwani1',
      color: '#00ff00'
    },
  ];

  return (
    <section className="relative py-32 px-6" id="contact">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2
            className="text-5xl md:text-7xl mb-6"
            style={{
              background: 'linear-gradient(90deg, #ff00ff, #00ffff, #00ff00)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 40px rgba(0,255,255,0.3)',
            }}
          >
            Get In Touch
          </h2>
          <motion.p
            className="text-xl text-gray-300 mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3
              className="text-3xl mb-8"
              style={{
                background: 'linear-gradient(90deg, #00ffff, #ff00ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <label className="block text-gray-300 mb-2">
                  <User className="inline w-4 h-4 mr-2" />
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                  style={{
                    background: 'rgba(0,0,0,0.6)',
                    border: '1px solid rgba(0,255,255,0.2)',
                    color: '#fff',
                  }}
                  onFocus={(e) => {
                    e.target.style.border = '1px solid rgba(0,255,255,0.5)';
                    e.target.style.boxShadow = '0 0 20px rgba(0,255,255,0.2)';
                  }}
                  onBlur={(e) => {
                    e.target.style.border = '1px solid rgba(0,255,255,0.2)';
                    e.target.style.boxShadow = 'none';
                  }}
                  placeholder="Enter your name"
                />
              </motion.div>

              {/* Email Input */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <label className="block text-gray-300 mb-2">
                  <Mail className="inline w-4 h-4 mr-2" />
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                  style={{
                    background: 'rgba(0,0,0,0.6)',
                    border: '1px solid rgba(0,255,255,0.2)',
                    color: '#fff',
                  }}
                  onFocus={(e) => {
                    e.target.style.border = '1px solid rgba(0,255,255,0.5)';
                    e.target.style.boxShadow = '0 0 20px rgba(0,255,255,0.2)';
                  }}
                  onBlur={(e) => {
                    e.target.style.border = '1px solid rgba(0,255,255,0.2)';
                    e.target.style.boxShadow = 'none';
                  }}
                  placeholder="Enter your email"
                />
              </motion.div>

              {/* Message Textarea */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
              >
                <label className="block text-gray-300 mb-2">
                  <MessageSquare className="inline w-4 h-4 mr-2" />
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all resize-none"
                  style={{
                    background: 'rgba(0,0,0,0.6)',
                    border: '1px solid rgba(0,255,255,0.2)',
                    color: '#fff',
                  }}
                  onFocus={(e) => {
                    e.target.style.border = '1px solid rgba(0,255,255,0.5)';
                    e.target.style.boxShadow = '0 0 20px rgba(0,255,255,0.2)';
                  }}
                  onBlur={(e) => {
                    e.target.style.border = '1px solid rgba(0,255,255,0.2)';
                    e.target.style.boxShadow = 'none';
                  }}
                  placeholder="Write your message here..."
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{
                  scale: isSubmitting ? 1 : 1.02,
                  boxShadow: isSubmitting ? 'none' : '0 0 40px rgba(0,255,255,0.5)',
                }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className="w-full py-4 rounded-xl relative overflow-hidden group"
                style={{
                  background: isSubmitting ? 'linear-gradient(90deg, #666, #888)' : 'linear-gradient(90deg, #00ffff, #00ff00)',
                  color: '#000',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                  }}
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Send className="w-5 h-5" />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </span>
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info & Social */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3
                className="text-3xl mb-8"
                style={{
                  background: 'linear-gradient(90deg, #ff00ff, #00ffff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Contact Information
              </h3>

              <div className="space-y-4">
                {contactInfo.map((info, i) => (
                  <motion.a
                    key={i}
                    href={info.href}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    className="flex items-center gap-4 p-6 rounded-2xl"
                    style={{
                      background: 'rgba(0,0,0,0.6)',
                      border: '1px solid rgba(0,255,255,0.2)',
                      backdropFilter: 'blur(10px)',
                      textDecoration: 'none',
                    }}
                  >
                    <div
                      className="p-3 rounded-full"
                      style={{
                        background: 'rgba(0,255,255,0.1)',
                        border: '1px solid rgba(0,255,255,0.3)',
                      }}
                    >
                      <info.icon
                        className="w-6 h-6"
                        style={{
                          color: '#00ffff',
                          filter: 'drop-shadow(0 0 8px rgba(0,255,255,0.6))',
                        }}
                      />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">{info.label}</div>
                      <div className="text-cyan-300">{info.value}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-xl text-gray-300 mb-4">Connect with me</h4>
              <div className="flex gap-4">
                {socials.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    whileHover={{
                      scale: 1.2,
                      rotate: 360,
                      y: -10,
                    }}
                    whileTap={{ scale: 0.9 }}
                    className="p-4 rounded-full"
                    style={{
                      background: 'rgba(0,0,0,0.6)',
                      border: `2px solid ${social.color}50`,
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    <social.icon
                      className="w-6 h-6"
                      style={{
                        color: social.color,
                        filter: `drop-shadow(0 0 8px ${social.color}80)`,
                      }}
                    />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Download Resume */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              <motion.a
                href="https://drive.google.com/file/d/1ivmK8J4ZsW9hjRbisinxqJREH9GpeGsL/view?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  scale: 1.02,
                  boxShadow: '0 0 40px rgba(255,0,255,0.5)',
                }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 w-full py-4 rounded-xl relative overflow-hidden"
                style={{
                  background: 'linear-gradient(90deg, #ff00ff, #00ffff)',
                  color: '#000',
                }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                  }}
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
                <Download className="w-5 h-5 relative z-10" />
                <span className="relative z-10">Download Resume</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-20 pt-10 border-t border-cyan-900/30 text-center"
        >
          <p className="text-gray-500 mb-2">
            © 2025 Lokesh Lalwani. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm">
            Crafted with passion, powered by creativity
          </p>
        </motion.div>
      </div>
    </section>
  );
}
