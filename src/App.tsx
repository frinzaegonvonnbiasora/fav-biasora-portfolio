/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  Mail, 
  Linkedin, 
  Github, 
  ExternalLink, 
  ChevronRight,
  Code,
  Palette,
  Settings,
  Verified,
  Award,
  BadgeCheck,
  Trophy,
  Share2,
  Terminal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { name: 'ABOUT.', href: '#about' },
    { name: 'SKILLS.', href: '#skills' },
    { name: 'EXPERIENCE.', href: '#experience' },
    { name: 'CERTIFICATIONS.', href: '#certifications' },
    { name: 'PROJECTS.', href: '#projects' },
    { name: 'CONTACT.', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-bg-dark/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 text-primary">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" />
            </svg>
          </div>
          <h2 className="text-xl font-black tracking-tighter">FAV <span className="text-primary">BIASORA</span></h2>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[10px] font-bold tracking-[0.2em] hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-bg-dark border-b border-white/10 px-6 py-8 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-bold tracking-widest"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 flex flex-col lg:flex-row items-center gap-12">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex-1 flex flex-col gap-8"
      >
        <div className="flex flex-col gap-4">
          <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tighter">
            Hi, I'm FAV Biasora, A <span className="text-primary">Computer Engineer</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
            Building intuitive digital experiences through minimalist design and user-centric research. Helping global brands connect with their audience through meaningful interaction.
          </p>
        </div>
        <div>
          <a 
            href="#projects" 
            className="inline-flex items-center justify-center bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-lg hover:shadow-primary/20 transition-all"
          >
            View My Work
          </a>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="flex-1 w-full aspect-square rounded-2xl bg-card-dark overflow-hidden relative group"
      >
        <img 
          src="/img.jpg" 
          alt="FAV Biasora" 
          className="w-full h-full object-cover transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 border-[16px] border-primary/10 pointer-events-none"></div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-20 border-t border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <h2 className="text-3xl font-black tracking-tighter">ABOUT.</h2>
        <div className="lg:col-span-2 flex flex-col gap-6">
          <p className="text-xl leading-relaxed text-slate-300">
            I am a passionate Computer Engineer with over 3 years of experience in hardware-software integration and system architecture. My philosophy centers on efficiency, scalability, and the belief that robust engineering is the foundation of great products. I strive to solve complex technical challenges through innovative, high-performance solutions.
          </p>
          <p className="text-lg leading-relaxed text-slate-400">
             Based in San Fabian, I've worked with tech giants and innovative startups to build reliable and efficient systems. I believe that deep technical knowledge combined with a systems-thinking approach leads to the most impactful engineering outcomes.
          </p>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillGroups = [
    {
      title: 'Engineering',
      icon: <Terminal className="w-8 h-8 text-primary" />,
      skills: ['PCB Design', 'IoT Systems', 'Circuit Analysis', 'Computer Technician']
    },
    {
      title: 'Development',
      icon: <Code className="w-8 h-8 text-primary" />,
      skills: ['C/C++', 'Python', 'Verilog', 'JavaScript', 'TypeScript', 'HTML/CSS']
    },
    {
      title: 'Hardware',
      icon: <Settings className="w-8 h-8 text-primary" />,
      skills: ['Arduino', 'ESP32', 'Raspberry Pi', 'Sensors & Actuators', 'Microcontrollers']
    }
  ];

  return (
    <section id="skills" className="py-20 border-t border-white/10">
      <h2 className="text-3xl font-black tracking-tighter mb-12">SKILLS.</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skillGroups.map((group, idx) => (
          <motion.div 
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 rounded-xl bg-card-dark border border-white/5 hover:border-primary/30 transition-colors"
          >
            <div className="mb-6">{group.icon}</div>
            <h3 className="text-xl font-bold mb-4">{group.title}</h3>
            <ul className="space-y-3 text-slate-400">
              {group.skills.map(skill => (
                <li key={skill} className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-primary rounded-full" />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Experience = () => {
  const experiences = [
    {
      period: '2021 — PRESENT',
      role: 'Senior Systems Engineer',
      company: 'Tech Infrastructure Corp',
      description: 'Led the development of high-performance distributed systems, improving server efficiency by 40%. Architected scalable cloud infrastructure used by millions of users.'
    },
    {
      period: '2018 — 2021',
      role: 'Embedded Systems Engineer',
      company: 'Smart Devices Inc',
      description: 'Designed and implemented firmware for next-generation IoT devices. Optimized power consumption and improved system reliability for consumer electronics.'
    },
    {
      period: '2015 — 2018',
      role: 'Hardware Engineer',
      company: 'Core Electronics',
      description: 'Assisted in PCB design and hardware prototyping for industrial automation systems. Conducted rigorous testing and validation of electronic components.'
    }
  ];

  return (
    <section id="experience" className="py-20 border-t border-white/10">
      <h2 className="text-3xl font-black tracking-tighter mb-12">EXPERIENCE.</h2>
      <div className="flex flex-col gap-16">
        {experiences.map((exp, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-start gap-4 md:gap-20"
          >
            <div className="min-w-[150px]">
              <span className="text-primary font-bold tracking-wider">{exp.period}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
              <p className="text-lg font-medium text-slate-500 mb-4">{exp.company}</p>
              <p className="text-slate-400 leading-relaxed max-w-2xl">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Certifications = () => {
  const certs = [
    { name: 'Cisco Packet Tracer', issuer: 'CISCO', icon: <Verified className="w-6 h-6" /> },
    { name: 'Interaction Design', issuer: 'HCI INSTITUTE', icon: <Award className="w-6 h-6" /> },
    { name: 'Nielsen Norman UX', issuer: 'NN GROUP', icon: <BadgeCheck className="w-6 h-6" /> },
    { name: 'Design Leadership', issuer: 'GENERAL ASSEMBLY', icon: <Trophy className="w-6 h-6" /> },
  ];

  return (
    <section id="certifications" className="py-20 border-t border-white/10">
      <h2 className="text-3xl font-black tracking-tighter mb-12">CERTIFICATIONS.</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {certs.map((cert, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 rounded-lg bg-card-dark border border-white/5 flex items-center gap-4 hover:bg-white/5 transition-colors"
          >
            <div className="w-12 h-12 bg-primary/20 text-primary flex items-center justify-center rounded-lg">
              {cert.icon}
            </div>
            <div>
              <p className="font-bold text-sm">{cert.name}</p>
              <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">{cert.issuer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: 'Bionic Arm',
      description: 'A bionic arm functions as a robotic arm which replicates human arm movements through its combination of electronic components and mechanical systems. The device construction utilizes a 3D-printed chassis together with servo motors and an Arduino Uno microcontroller. A joystick controller system controls the arm because it transmits signals to the Arduino which activates the servo motors and manages the arm\'s joints and gripper operations. The system operates as a standard solution for robotics education purposes and automation research projects and development of assistive technology prototypes.',
      tags: ['ROBOTICS', 'ARDUINO']
    },
    {
      title: 'Mini Arcade',
      description: 'A mini arcade using Raspberry Pi 5 functions as a small gaming system which allows users to experience both traditional arcade games and retro video games from its compact cabinet. The system operates on a Raspberry Pi 5 which functions as its primary computer to run software that enables users to play games from both retro gaming platforms and older arcade systems.',
      tags: ['RASPBERRY PI', 'GAMING']
    },
    {
      title: 'PCB Design',
      description: 'PCB design creates a circuit board which connects electronic components through conductive traces while providing mechanical support to those components. The design starts with a schematic diagram which shows how components like resistors and capacitors and microcontrollers and sensors connect to each other.',
      tags: ['HARDWARE', 'ELECTRONICS']
    },
    {
      title: 'Light Follower Robot',
      description: 'A light follower robot is an autonomous robot designed to detect and move toward a light source. The robot uses light sensors which include LDRs to detect various light intensity levels from different angles.',
      tags: ['ROBOTICS', 'SENSORS']
    },
    {
      title: 'Soccer Bot',
      description: 'The soccer robot operates through its ESP32 system to perform soccer matches by utilizing its ball detection system to control the ball movements and direct the ball toward the goal. The robot uses ESP32 microcontroller as its primary system to handle all incoming sensor data while controlling the motors that operate the robot\'s movements.',
      tags: ['ROBOTICS', 'ESP32']
    },
    {
      title: 'Hacking Device',
      description: 'An ESP32 microcontroller and a tiny display screen are used to create the portable Wi-Fi and Bluetooth security testing device known as an ESP32 Marauder. The ESP32 Marauder firmware, which the device runs, enables users to examine wireless signals and scan neighboring wireless networks.',
      tags: ['SECURITY', 'ESP32']
    },
    {
      title: 'POS Website',
      description: 'A Point of Sale (POS) website is a web-based system used by companies like small shops and retail establishments to handle customer purchases, inventory, and sales transactions. Through a digital interface that can be accessed via a web browser, users can process payments, create receipts, and record sales.',
      tags: ['WEB', 'BUSINESS']
    },
    {
      title: 'Temp & Humidity Device',
      description: 'An electronic system intended to measure and track ambient temperature and humidity levels is called a temperature and humidity sensor device. This gadget gathers real-time environmental data using a DHT11 sensor and an Arduino Nano microcontroller.',
      tags: ['IOT', 'ARDUINO']
    }
  ];

  return (
    <section id="projects" className="py-20 border-t border-white/10">
      <h2 className="text-3xl font-black tracking-tighter mb-12">PROJECTS.</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {projects.map((project, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group bg-card-dark p-10 rounded-2xl border border-white/5 hover:border-primary/30 transition-all cursor-pointer"
          >
            <h3 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors">{project.title}</h3>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">{project.description}</p>
            <div className="flex gap-3">
              {project.tags.map(tag => (
                <span key={tag} className="px-4 py-1.5 rounded-full bg-white/5 text-[10px] font-bold tracking-widest uppercase">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-20 border-t border-white/10 mb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-3xl font-black tracking-tighter mb-8">CONTACT.</h2>
          <p className="text-xl text-slate-400 mb-12 leading-relaxed">
            Interested in working together or just want to say hi? Feel free to reach out via email or connect with me on social media.
          </p>
          <div className="flex flex-col gap-8">
            <a href="mailto:hello@favbiasora.com" className="flex items-center gap-5 group">
              <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold group-hover:text-primary transition-colors">hello@favbiasora.com</span>
            </a>
            <a href="#" className="flex items-center gap-5 group">
              <div className="w-12 h-12 rounded-full bg-white text-bg-dark flex items-center justify-center group-hover:scale-110 transition-transform">
                <Linkedin className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold group-hover:text-primary transition-colors">LinkedIn Profile</span>
            </a>
            <a href="#" className="flex items-center gap-5 group">
              <div className="w-12 h-12 rounded-full bg-white text-bg-dark flex items-center justify-center group-hover:scale-110 transition-transform">
                <Github className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold group-hover:text-primary transition-colors">GitHub Repository</span>
            </a>
          </div>
        </div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-card-dark p-10 rounded-2xl border border-white/5"
        >
          <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-3">
              <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                className="bg-bg-dark border border-white/10 rounded-lg p-4 focus:outline-none focus:border-primary transition-colors text-white"
              />
            </div>
            <div className="flex flex-col gap-3">
              <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">Email</label>
              <input 
                type="email" 
                placeholder="john@example.com"
                className="bg-bg-dark border border-white/10 rounded-lg p-4 focus:outline-none focus:border-primary transition-colors text-white"
              />
            </div>
            <div className="flex flex-col gap-3">
              <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">Message</label>
              <textarea 
                rows={4}
                placeholder="How can I help you?"
                className="bg-bg-dark border border-white/10 rounded-lg p-4 focus:outline-none focus:border-primary transition-colors text-white resize-none"
              />
            </div>
            <button className="w-full bg-primary text-white font-bold py-5 rounded-lg hover:opacity-90 transition-opacity text-lg">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="w-full py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3 opacity-30">
          <div className="w-6 h-6">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" />
            </svg>
          </div>
          <p className="text-[10px] font-bold tracking-widest">FAV <span className="text-primary">BIASORA</span> © 2024</p>
        </div>
        <div className="flex gap-10">
          {['Twitter', 'Dribbble', 'Instagram'].map(social => (
            <a 
              key={social} 
              href="#" 
              className="text-[10px] font-bold tracking-widest opacity-30 hover:opacity-100 hover:text-primary transition-all uppercase"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-bg-dark selection:bg-primary/30">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Certifications />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
