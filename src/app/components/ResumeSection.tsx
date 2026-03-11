import { GraduationCap, Briefcase, Code, Award, Download, Eye } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

export function ResumeSection() {
  const education = [
    {
      degree: "Bachelor's in Software Development",
      institution: "University of Technology",
      period: "2022 - Present",
      description:
        "Pursuing a degree in Software Development with focus on web technologies, database systems, and software engineering principles. Maintaining a strong GPA while actively participating in coding competitions.",
    },
    {
      degree: "Web Development Bootcamp",
      institution: "Online Learning Platform",
      period: "2022",
      description:
        "Completed intensive bootcamp covering HTML, CSS, JavaScript, and modern frameworks. Built multiple projects and learned industry best practices for web development.",
    },
  ];

  const experience = [
    {
      title: "Freelance Web Developer",
      organization: "Various Clients",
      period: "2023 - Present",
      description:
        "Working with local businesses to develop and maintain websites. Gained experience in client communication, project management, and delivering solutions within deadlines.",
      responsibilities: [
        "Developed responsive websites using HTML, CSS, and JavaScript",
        "Collaborated with clients to understand requirements",
        "Implemented modern UI/UX designs",
        "Maintained and updated existing web applications",
      ],
    },
    {
      title: "Personal Project Development",
      organization: "Self-Learning",
      period: "2021 - Present",
      description:
        "Continuously building personal projects to enhance skills in modern web development. Focusing on creating practical applications that solve real-world problems.",
      responsibilities: [
        "Built Student Management System using Python and Bootstrap",
        "Created English Grammar Learning Game with Vue.js",
        "Developed Web Banking Application with Java backend",
        "Learned and applied best practices in software development",
      ],
    },
  ];

  const keyProjects = [
    {
      title: "Student Management System",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Python"],
      description: "Comprehensive system to manage student records and grades",
    },
    {
      title: "English Grammar Learning Game",
      technologies: ["Vue.js", "JavaScript", "CSS3"],
      description: "Interactive game for learning 12 English tenses",
    },
    {
      title: "Web Banking Application",
      technologies: ["JavaScript", "Bootstrap", "Java", "REST API"],
      description: "Simple banking interface with transaction management",
    },
  ];

  const skills = [
    { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "Bootstrap", "Vue.js"] },
    { category: "Backend/Programming", items: ["Java", "Python"] },
    { category: "Tools", items: ["Git", "GitHub", "Figma"] },
    { category: "Design", items: ["UI/UX Design", "Responsive Design"] },
  ];

  const achievements = [
    {
      title: "Dean's List",
      description: "Academic excellence award for maintaining high GPA",
      icon: Award,
      color: "text-yellow-500",
    },
    {
      title: "Web Development Certificate",
      description: "Completed comprehensive web development bootcamp",
      icon: Award,
      color: "text-blue-500",
    },
    {
      title: "15+ Projects Completed",
      description: "Successfully delivered personal and client projects",
      icon: Award,
      color: "text-green-500",
    },
  ];

  const handleDownloadCV = () => {
    // Placeholder for CV download functionality
    alert("CV download feature - connect to your actual CV file");
  };

  const handleViewCV = () => {
    // Placeholder for viewing CV
    alert("CV view feature - open CV in new tab or modal");
  };

  return (
    <section id="resume" className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Resume / CV
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
            My educational background, professional experience, and key achievements
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={handleViewCV}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Eye className="mr-2 h-4 w-4" />
              View CV
            </Button>
            <Button
              onClick={handleDownloadCV}
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950"
            >
              <Download className="mr-2 h-4 w-4" />
              Download CV
            </Button>
          </div>
        </div>

        {/* Education */}
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <GraduationCap className="h-8 w-8 text-blue-600 dark:text-blue-400 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Education
            </h3>
          </div>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {edu.degree}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="text-blue-600 dark:text-blue-400 font-medium mt-2 md:mt-0">
                    {edu.period}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {edu.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Skills Summary */}
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <Code className="h-8 w-8 text-blue-600 dark:text-blue-400 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Skills
            </h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skillGroup, index) => (
              <Card
                key={index}
                className="p-6 border border-gray-200 dark:border-gray-700"
              >
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                  {skillGroup.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <Briefcase className="h-8 w-8 text-blue-600 dark:text-blue-400 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Experience / Internship
            </h3>
          </div>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <Card
                key={index}
                className="p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {exp.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {exp.organization}
                    </p>
                  </div>
                  <span className="text-blue-600 dark:text-blue-400 font-medium mt-2 md:mt-0">
                    {exp.period}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                  {exp.description}
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                  {exp.responsibilities.map((resp, respIndex) => (
                    <li key={respIndex}>{resp}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Projects */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Key Projects
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {keyProjects.map((project, index) => (
              <Card
                key={index}
                className="p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Achievements & Certifications
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className="p-6 text-center border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                <achievement.icon
                  className={`h-12 w-12 ${achievement.color} mx-auto mb-4`}
                />
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {achievement.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {achievement.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
