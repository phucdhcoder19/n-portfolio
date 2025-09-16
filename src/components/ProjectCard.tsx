import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

interface ProjectCardProps {
  title: string;
  role: string;
  teamSize: number;
  year: number;
  overview: string;
  keyContributions: string[];
  skillsGained: string[];
  emoji?: string;
}

const ProjectCard = ({
  title = "Project Title",
  role = "Project Role",
  teamSize = 5,
  year = 2023,
  overview = "A brief overview of the project and its objectives.",
  keyContributions = [
    "Key contribution one",
    "Key contribution two",
    "Key contribution three",
  ],
  skillsGained = ["Skill one", "Skill two", "Skill three"],
  emoji = "📋",
}: ProjectCardProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <motion.div
      className="w-full"
      layout
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <Card className="overflow-hidden bg-white border-2 border-gray-200 hover:border-teal-500/30 transition-all duration-300 shadow-sm hover:shadow-md">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{emoji}</span>
              <div>
                <CardTitle className="text-xl font-bold text-gray-800 leading-tight">
                  {title}
                </CardTitle>
              </div>
            </div>
          </div>
          
          {/* Always visible project details */}
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-600">Role:</span>
              <span className="text-sm text-teal-600 font-medium">{role}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-600">Team Size:</span>
              <span className="text-sm text-gray-700">{teamSize}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-600">Year:</span>
              <span className="text-sm text-gray-700">{year}</span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          <AnimatePresence mode="wait">
            {isExpanded && (
              <motion.div
                key="expanded"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 mb-4"
              >
                {/* Overview Section */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Overview:</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{overview}</p>
                </div>

                {/* Key Contributions Section */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Key Contributions:</h4>
                  <ul className="space-y-2">
                    {keyContributions.map((contribution, index) => (
                      <li key={index} className="text-gray-600 text-sm flex items-start gap-2">
                        <span className="text-teal-500 mt-1 font-bold">•</span>
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Gained Section */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Skills Gained:</h4>
                  <p className="text-gray-600 text-sm">
                    {skillsGained.join(", ")}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full mt-4 text-teal-600 hover:text-teal-700 hover:bg-teal-50"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-4 h-4 mr-1" />
                Collapse
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 mr-1" />
                Expand for details
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ProjectCard;