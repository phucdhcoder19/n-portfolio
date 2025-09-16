import React from "react";
import { motion } from "framer-motion";
import Navigation from "./Navigation";
import ProjectCard from "./ProjectCard";
import SkillsSection from "./SkillsSection";
import ContactForm from "./ContactForm";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import profileImage1 from "/public/images/z7002321384539_ae629bf342fb4ea688b8836f1fcc19ad.jpg";
import profileImage2 from "/public/images/z7002322070424_3611637199a6830b4275f335eefd9990.jpg";

const Home = () => {
  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  // Projects data in the requested order
  const projects = [
    // Top Row - Left
    {
      title: "Student Event Organizer",
      role: "Event Organizer",
      teamSize: 5,
      year: 2022,
      overview:
        "Organized interactive and educational activities for primary school students.",
      keyContributions: [
        "Planned and hosted engaging games",
        "Explained rules clearly",
        "Ensured a safe and fun environment",
        "Collaborated with team members",
      ],
      skillsGained: [
        "Event planning",
        "teamwork",
        "communication",
        "problem-solving",
      ],
      emoji: "🎉",
    },
    // Top Row - Right
    {
      title: "Sales Consultant – Rau Má Mix",
      role: "Sales Consultant",
      teamSize: 10,
      year: 2023,
      overview:
        "Worked as a frontline sales consultant to promote beverage products.",
      keyContributions: [
        "Engaged customers and introduced new drinks",
        "Upsold combo deals based on customer needs",
        "Delivered service aligned with company standards",
      ],
      skillsGained: [
        "Sales",
        "customer service",
        "persuasion",
        "interpersonal communication",
      ],
      emoji: "🛍️",
    },
    // Bottom Row - Left
    {
      title: "VinFast Voucher Discount Strategy",
      role: "Project Leader",
      teamSize: 10,
      year: 2023,
      overview:
        "Led a team to build a discount voucher strategy for VinFast focused on profitability and appeal.",
      keyContributions: [
        "Conducted market research and customer segmentation",
        "Developed a data-driven discount plan",
        "Managed budget and cost-efficiency",
        "Presented final proposal to mock stakeholders",
      ],
      skillsGained: [
        "Leadership",
        "strategic thinking",
        "financial planning",
        "business presentation",
      ],
      emoji: "🚀",
    },
    // Bottom Row - Right
    {
      title: "Consumer Behavior Analysis on E-commerce Platform",
      role: "Team Leader",
      teamSize: 6,
      year: 2023,
      overview:
        "Led a team project to study consumer behavior on an e-commerce platform.",
      keyContributions: [
        "Designed and conducted user surveys",
        "Analyzed data using SPSS",
        "Interpreted findings to understand e-commerce trends",
        "Presented research results with actionable insights",
      ],
      skillsGained: [
        "Leadership",
        "market research",
        "data analysis (SPSS)",
        "reporting",
        "critical thinking",
      ],
      emoji: "🛒",
    },
  ];

  // Certificates data
  const certificates = [
    { name: "Office Informatics Certificate (Office IT Skills)", icon: "🖥️" },
    { name: "TOEIC 650 Certificate", icon: "🌐" },
    { name: "Communication & Teamwork Skills Certificate", icon: "👥" },
  ];

  // Interests data
  const interests = [
    "Reading marketing blogs and books (Contagious, Building a StoryBrand)",
    "Passionate about branding, consumer behavior, and marketing trends",
    "Creating social media content and experimenting with design tools",
    "Following case studies, advertising campaigns, and industry updates",
  ];

  return (
    <div className="bg-white min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section
        id="hero"
        className="pt-20 pb-16 px-4 md:px-8 lg:px-16 bg-gradient-to-r from-teal-50 to-blue-50"
      >
        <div className="max-w-6xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            {/* Profile Image */}
            <div className="mb-8 flex justify-center">
              <img
                src={profileImage1}
                alt="Đặng Thị Yến Nhi"
                className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white shadow-lg"
              />
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
              Đặng Thị Yến Nhi
            </h1>
            <h2 className="text-xl md:text-2xl text-teal-700 mb-6">
              Marketing Intern
            </h2>
            <div className="flex justify-center space-x-4 mb-8">
              <Badge variant="outline" className="px-4 py-2 text-sm bg-white">
                <span className="mr-2">📧</span> nhi15.06.04@gmail.com
              </Badge>
              <Badge variant="outline" className="px-4 py-2 text-sm bg-white">
                <span className="mr-2">📱</span> +84 329 305 279
              </Badge>
            </div>
            <div className="mt-8">
              <a
                href="#contact"
                className="bg-teal-600 hover:bg-teal-700 text-white font-medium py-3 px-6 rounded-md transition-colors duration-300"
              >
                Get In Touch
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
              About Me
            </h2>
            <Card className="border-none shadow-lg">
              <CardContent className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  {/* Profile Image */}
                  <div className="flex-shrink-0">
                    <img
                      src={profileImage1}
                      alt="Đặng Thị Yến Nhi"
                      className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-3 border-teal-200 shadow-md"
                    />
                  </div>

                  {/* About Text */}
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl font-semibold text-teal-700 mb-2">
                      Đặng Thị Yến Nhi
                    </h3>
                    <p className="text-lg text-gray-600 mb-4">
                      Marketing Intern
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      I am a detail-oriented and enthusiastic Marketing student
                      with a passion for branding, market research, and consumer
                      behavior. I have foundational knowledge in social media
                      management, content creation, and event organization,
                      gained through both academic coursework and
                      extracurricular projects. I am eager to apply marketing
                      principles in real business settings and contribute as a
                      valuable team member.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <SkillsSection />
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Project Experience
            </h2>

            {/* 2x2 Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <ProjectCard
                  key={index}
                  title={project.title}
                  role={project.role}
                  teamSize={project.teamSize}
                  year={project.year}
                  overview={project.overview}
                  keyContributions={project.keyContributions}
                  skillsGained={project.skillsGained}
                  emoji={project.emoji}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Education
            </h2>
            <Card className="border-none shadow-lg">
              <CardContent className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row justify-between mb-4">
                  <h3 className="text-xl font-semibold text-teal-700">
                    Ho Chi Minh City University of Technology (HUTECH)
                  </h3>
                  <span className="text-gray-600">
                    September 2022 – Present
                  </span>
                </div>
                <p className="text-lg font-medium mb-2">
                  Bachelor's Degree in Marketing
                </p>
                <p className="text-gray-700 mb-4">GPA: 3.0 / 4.0</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Certificates & Awards
            </h2>
            <Card className="border-none shadow-lg">
              <CardContent className="p-6 md:p-8">
                <ul className="space-y-4">
                  {certificates.map((cert, index) => (
                    <li key={index} className="flex items-center">
                      <span className="text-2xl mr-3">{cert.icon}</span>
                      <span className="text-gray-700">{cert.name}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Interests Section */}
      <section
        id="interests"
        className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Interests & Activities
            </h2>
            <Card className="border-none shadow-lg">
              <CardContent className="p-6 md:p-8">
                <ul className="space-y-3">
                  {interests.map((interest, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-teal-600 mr-2">•</span>
                      <span className="text-gray-700">{interest}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Contact Me
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Contact Info with Photo */}
              <div>
                <Card className="border-none shadow-lg h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-6">
                      <img
                        src={profileImage2}
                        alt="Đặng Thị Yến Nhi"
                        className="w-20 h-20 rounded-full object-cover border-2 border-teal-200"
                      />
                      <div>
                        <h3 className="text-lg font-semibold text-teal-700">
                          Đặng Thị Yến Nhi
                        </h3>
                        <p className="text-gray-600">Marketing Intern</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center">
                        <span className="text-xl mr-3">📧</span>
                        <div>
                          <p className="text-sm text-gray-500">Email</p>
                          <a
                            href="mailto:nhi15.06.04@gmail.com"
                            className="text-gray-700 hover:text-teal-600 transition-colors"
                          >
                            nhi15.06.04@gmail.com
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <span className="text-xl mr-3">📞</span>
                        <div>
                          <p className="text-sm text-gray-500">Phone</p>
                          <a
                            href="tel:+84329305279"
                            className="text-gray-700 hover:text-teal-600 transition-colors"
                          >
                            +84 329 305 279
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <span className="text-xl mr-3">📸</span>
                        <div>
                          <p className="text-sm text-gray-500">Instagram</p>
                          <a
                            href="https://instagram.com/hni.miu15"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-700 hover:text-teal-600 transition-colors"
                          >
                            @hni.miu15
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <span className="text-xl mr-3">📍</span>
                        <div>
                          <p className="text-sm text-gray-500">Address</p>
                          <p className="text-gray-700">
                            Ho Chi Minh City, Vietnam
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <div>
                <ContactForm />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 md:px-8 lg:px-16 bg-gray-800 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-lg font-medium">Đặng Thị Yến Nhi</p>
              <p className="text-gray-400">Marketing Student</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} All Rights Reserved
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
