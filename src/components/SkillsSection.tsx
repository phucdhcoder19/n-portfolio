import React from "react";
import { Progress } from "./ui/progress";
import { Card, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";
import { motion } from "framer-motion";
import {
  Brush,
  Users,
  Lightbulb,
  PuzzleIcon,
  Facebook,
  Instagram,
  Linkedin,
  FileText,
  Palette,
  Video,
  FileSpreadsheet,
} from "lucide-react";

interface SkillProps {
  name: string;
  proficiency: number;
  icon: React.ReactNode;
}

interface SkillsSectionProps {
  softSkills?: SkillProps[];
  technicalSkills?: SkillProps[];
}

const SkillsSection: React.FC<SkillsSectionProps> = ({
  softSkills = [
    {
      name: "Communication",
      proficiency: 85,
      icon: <FileText className="h-5 w-5" />,
    },
    {
      name: "Teamwork & Collaboration",
      proficiency: 90,
      icon: <Users className="h-5 w-5" />,
    },
    {
      name: "Creativity & Innovation",
      proficiency: 80,
      icon: <Lightbulb className="h-5 w-5" />,
    },
    {
      name: "Problem-Solving",
      proficiency: 75,
      icon: <PuzzleIcon className="h-5 w-5" />,
    },
  ],
  technicalSkills = [
    {
      name: "Social Media Management",
      proficiency: 85,
      icon: <Facebook className="h-5 w-5" />,
    },
    {
      name: "Content Writing & Copywriting",
      proficiency: 80,
      icon: <FileText className="h-5 w-5" />,
    },
    {
      name: "Graphic Design (Canva, Photoshop)",
      proficiency: 70,
      icon: <Palette className="h-5 w-5" />,
    },
    {
      name: "Video Editing (CapCut, Premiere Pro)",
      proficiency: 65,
      icon: <Video className="h-5 w-5" />,
    },
    {
      name: "Microsoft Office",
      proficiency: 90,
      icon: <FileSpreadsheet className="h-5 w-5" />,
    },
  ],
}) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="skills" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-2 text-gray-800">Skills</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            My professional skillset combines soft skills and technical
            expertise to deliver effective marketing solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Soft Skills Column */}
          <Card className="bg-white shadow-md border-0">
            <CardContent className="pt-6">
              <div className="flex items-center mb-6">
                <Brush className="h-6 w-6 text-teal-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">
                  Soft Skills
                </h3>
              </div>
              <Separator className="mb-6" />
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="space-y-6"
              >
                {softSkills.map((skill, index) => (
                  <motion.div key={index} variants={item} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="mr-2 text-teal-600">{skill.icon}</span>
                        <span className="font-medium text-gray-700">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {skill.proficiency}%
                      </span>
                    </div>
                    <Progress value={skill.proficiency} className="h-2" />
                  </motion.div>
                ))}
              </motion.div>
            </CardContent>
          </Card>

          {/* Technical Skills Column */}
          <Card className="bg-white shadow-md border-0">
            <CardContent className="pt-6">
              <div className="flex items-center mb-6">
                <Lightbulb className="h-6 w-6 text-teal-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">
                  Technical Skills
                </h3>
              </div>
              <Separator className="mb-6" />
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="space-y-6"
              >
                {technicalSkills.map((skill, index) => (
                  <motion.div key={index} variants={item} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="mr-2 text-teal-600">{skill.icon}</span>
                        <span className="font-medium text-gray-700">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {skill.proficiency}%
                      </span>
                    </div>
                    <Progress value={skill.proficiency} className="h-2" />
                  </motion.div>
                ))}
              </motion.div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
