import React, { useState } from 'react';
import { Code, Award, TrendingUp, Mail, Linkedin, Github, Menu, X, Clock, Pen, Book, Check } from 'lucide-react';

const Portfolio = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCertification, setSelectedCertification] = useState(null);
  const projects = [
    {
      title: "Tutorials Ninja",
      description: "I developed a comprehensive, data-driven automation test suite for the Tutorials Ninja e-commerce platform using 'Selenium' and 'Java' based on the 'TestNG' framework. The goal was to validate the stability of the core shopping functions and user account management.",
      tech: ["Selenium", "Java", "TestNG", "Maven","Extent reports","Log4j","Eclipse"],
      impact: "The resulting automation suite includes 20 high-priority test cases, achieving 60% functional coverage on critical e-commerce modules."
    },
    {
      title: "BlazeDemo",
      description: "I successfully developed a robust End-to-End (E2E) automation suite for the critical flight booking workflow using 'Selenium WebDriver' with 'Java' and the 'TestNG' framework. My primary focus was to ensure the integrity of the core revenue path, from search to confirmation.",
      tech: ["Selenium","java","TestNG","Eclipse"],
      impact: "This automation initiative achieved [90-100]% test coverage of the primary user journey. This resulted in a reduction of manual testing"
    },
    {
      title: "Test Automation Practice blogspot",
      description: "This project was undertaken using 'playwright' with 'Javascript' and the specifically to accelerate technical skill acquisition and prove proficiency in handling difficult web automation challenges outside of simple form filling.",
      tech: ["Playwright", "Visual Studio"],
      impact: "The successful automation of 10+ challenging scenarios resulted in a strong, demonstrable command over advanced  playwright features and synchronization techniques, validating my readiness to tackle complex real-world automation assignments."
    }
  ];

  const achievements = [
    {
      title: "Time Savings",
      description: "Accelerated manual regression testing cycles by over 3 hours per run by designing and implementing robust End-to-End (E2E) automation suites across multiple platforms, significantly reducing time-to-market.",
      icon: <Clock className="w-8 h-8" />
    },
    {
      title: "Scope & Quality",
      description: "Established a comprehensive test repository of approximately 75 automated test cases, achieving 100% coverage for critical user flows, and enhanced result transparency by integrating Extent Reports for professional, shareable logging.",
      icon: <Check className="w-8 h-8" />
    },
    {
      title: "KT & Mentorship",
      description: "Acted as a subject matter expert by successfully training two students in end-to-end test automation processes using 'Selenium and TestNG'. This experience not only refined my ability to articulate complex technical concepts clearly but also solidified my foundational knowledge of the tools through teaching and troubleshooting.",
      icon: <Award className="w-8 h-8" />
    }
  ];

  const successStories = [
    {
      title: "Handling Dynamic Webelements on Speedy Serve",
      story: "Successfully navigated dynamic webelements on demanding freelancing project for 'speedy serve' applying critical thinking and advanced Automation techniques and for that i have received payment. ",
      image:"/images/speedyserve.png",
    },
    {
      title: "Performance Optimization",
      story: "Future-focused professional leveraging Generative AI tools to accelerate career readiness. Demonstrated a 25% improvement in communication clarity (validated through AI-driven feedback loops) and achieved high-level proficiency in automation testing interview scenarios, underscoring a commitment to continuous, data-driven skill enhancement.",
      image:"/images/ai.png",
    },
    {
      title: "JIGNASA",
      story: "The G-tutor project was initiated as a direct, college-level response to the urgent need for accessible educational materials during the COVID-19 pandemic. With campus closures disrupting traditional learning, the primary objective was to rapidly deploy a centralized, user-friendly academic notes website to ensure students maintained continuous access to essential lecture notes, syllabus materials, and preparatory resources. This platform transitioned critical academic resources to a reliable digital format.",
      image:"/images/success.jpeg",
    }
  ];

   const Certifications = [
    {
      id: 1,
      name: "Software Testing & Automation Internship",
      organization: "Edureka",
      description: "Practical mastery of E2E Test Automation and scalable framework design. Proficiently utilized 'Selenium WebDriver' and 'Java' to implement advanced architectures, including Page Object Model (POM) and 'Data-Driven Testing'.",
      image: "/certifications/internship.jpg" // You'll add your actual image here
    },
    {
      id: 2,
      name: "Software Engineering Foundations",
      organization: "Edureka",
      description: "Solid foundation in core Software Engineering principles: Object-Oriented Programming (OOP), Data Structures, and Git. Leveraged clean code practices for building robust and scalable automation frameworks.",
      image: "/certifications/software foundations.jpg" // You'll add your actual image here
    },
    {
      id: 3,
      name: "Manual Testing Certification",
      organization: "Edureka",
      description: "Formal certification validating proficiency in industry-standard QA methodologies and the full Software Testing Life Cycle (STLC). Covered comprehensive test design, systematic execution, defect management, and quality reporting.",
      image: "/certifications/manual test.jpg" // You'll add your actual image here
    },
  ];
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Code className="w-8 h-8 text-blue-400" />
              <span className="text-xl font-bold">Rahul QA</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
              <a href="#achievements" className="hover:text-blue-400 transition">Achievements</a>
              <a href="#success" className="hover:text-blue-400 transition">Success Stories</a>
              <a href="#Certifications" className="hover:text-blue-400 transition">Certifications</a>
              <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              <a href="#projects" className="block py-2 hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>Projects</a>
              <a href="#achievements" className="block py-2 hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>Achievements</a>
              <a href="#success" className="block py-2 hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>Success Stories</a>
              <a href="#Certifications" className="block py-2 hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>Certifications</a>
              <a href="#contact" className="block py-2 hover:text-blue-400" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </div>
          )}
        </div>
      </nav>

       {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <img 
                src="/images/unnamed (2).jpg" 
                alt="Gannaji Rahul"
                className="w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-2xl"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 hidden items-center justify-center text-6xl font-bold text-white">
                GR
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Gannaji Rahul
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Freelance QA Engineer | Selenium (Java) • Playwright • Manual Testing | 1.5 Years Experience
          </p>
          <div className="flex justify-center space-x-4">
            <a href="#projects" className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg font-semibold transition">
              View Projects
            </a>
            <a href="#contact" className="border border-slate-600 hover:border-blue-400 px-8 py-3 rounded-lg font-semibold transition">
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition">
                <h3 className="text-xl font-bold mb-3 text-blue-400">{project.title}</h3>
                <p className="text-slate-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="bg-slate-700 px-3 py-1 rounded-full text-sm">{tech}</span>
                  ))}
                </div>
                <p className="text-green-400 font-semibold">✓ {project.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Key Achievements</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, idx) => (
              <div key={idx} className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 border border-slate-700 text-center hover:scale-105 transition">
                <div className="text-blue-400 mb-4 flex justify-center">{achievement.icon}</div>
                <h3 className="text-xl font-bold mb-3">{achievement.title}</h3>
                <p className="text-slate-300">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* Certifications Section */}
      <section id="Certifications" className="py-16 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Certifications</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Certifications.map((cert) => (
              <div 
                key={cert.id}
                onClick={() => setSelectedCertification(cert)}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition cursor-pointer transform hover:scale-105"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-500/10 p-3 rounded-lg">
                    <Award className="w-8 h-8 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{cert.name}</h3>
                    <p className="text-slate-400 mb-2">{cert.organization}</p>
                    <p className="text-sm text-slate-500">{cert.description}</p>
                    <p className="text-blue-400 text-sm mt-3 font-semibold">Click to view certificate →</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification Modal */}
      {selectedCertification && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedCertification(null)}
        >
          <div 
            className="bg-slate-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-slate-800 border-b border-slate-700 p-4 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold">{selectedCertification.name}</h3>
                <p className="text-slate-400">{selectedCertification.organization}</p>
              </div>
              <button 
                onClick={() => setSelectedCertification(null)}
                className="text-slate-400 hover:text-white transition"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="p-6">
              <div className="bg-slate-900 rounded-lg p-8 text-center">
                <img 
                  src={selectedCertification.image} 
                  alt={selectedCertification.name}
                  className="max-w-full h-auto mx-auto rounded-lg shadow-2xl"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <div className="hidden">
                  <div className="text-slate-400 mb-4">
                    <Award className="w-24 h-24 mx-auto mb-4 text-blue-400" />
                    <p className="text-lg">Certificate image will appear here</p>
                    <p className="text-sm mt-2">Add your certification image to: <code className="bg-slate-800 px-2 py-1 rounded">public/certifications/manual-testing-cert.jpg</code></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Stories Section */}
      <section id="success" className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Success Stories</h2>
          <div className="space-y-6">
            {successStories.map((story, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-blue-500 transition">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <img 
                      src={story.image} 
                      alt={story.title}
                      className="w-full md:w-32 h-32 object-cover rounded-lg"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="w-full md:w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg hidden items-center justify-center">
                      <TrendingUp className="w-12 h-12 text-blue-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4 text-blue-400">{story.title}</h3>
                    <p className="text-slate-300 text-lg leading-relaxed">{story.story}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Connect</h2>
          <p className="text-xl text-slate-300 mb-8">
            Seeking to Connect with Potential collaborators on Automation projects. Let's discuss Your needs.
          </p>
          <div className="flex justify-center space-x-6">
            <a href="mailto:gannajirahul@gmail.com" className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg transition">
              <Mail className="w-5 h-5" />
              <span>Email</span>
            </a>
            <a href="https://www.linkedin.com/in/gannajirahul/" className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg transition">
              <Linkedin className="w-5 h-5" />
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com/gannajirahul1" className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg transition">
              <Github className="w-5 h-5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-8 text-center text-slate-400 border-t border-slate-800">
        <p>2025 Automation Testing Portfolio.© Gannaji Rahul</p>
      </footer>
    </div>
  );
};

export default Portfolio;