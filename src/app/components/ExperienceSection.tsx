import { GraduationCap, Briefcase, Code, Award } from "lucide-react";
import { Card } from "./ui/card";

export function ExperienceSection() {
  const timeline = [
    {
      icon: GraduationCap,
      title: "Bachelor's in Software Development",
      organization: "University of Technology",
      period: "2022 - Present",
      description:
        "Pursuing a degree in Software Development with focus on web technologies, database systems, and software engineering principles. Maintaining a strong GPA while actively participating in coding competitions.",
      type: "education",
    },
    {
      icon: Code,
      title: "Personal Project Development",
      organization: "Self-Learning",
      period: "2021 - Present",
      description:
        "Continuously building personal projects to enhance skills in modern web development. Focusing on creating practical applications that solve real-world problems using Vue.js, JavaScript, and responsive design.",
      type: "project",
    },
    {
      icon: Briefcase,
      title: "Freelance Web Developer",
      organization: "Various Clients",
      period: "2023 - Present",
      description:
        "Working with local businesses to develop and maintain websites. Gained experience in client communication, project management, and delivering solutions within deadlines.",
      type: "work",
    },
    {
      icon: Award,
      title: "Web Development Bootcamp",
      organization: "Online Learning Platform",
      period: "2022",
      description:
        "Completed intensive bootcamp covering HTML, CSS, JavaScript, and modern frameworks. Built multiple projects and learned industry best practices for web development.",
      type: "education",
    },
  ];

  const getBackgroundColor = (type: string) => {
    switch (type) {
      case "education":
        return "bg-blue-100 dark:bg-blue-900";
      case "work":
        return "bg-green-100 dark:bg-green-900";
      case "project":
        return "bg-purple-100 dark:bg-purple-900";
      default:
        return "bg-gray-100 dark:bg-gray-700";
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case "education":
        return "text-blue-600 dark:text-blue-400";
      case "work":
        return "text-green-600 dark:text-green-400";
      case "project":
        return "text-purple-600 dark:text-purple-400";
      default:
        return "text-gray-600 dark:text-gray-400";
    }
  };

  return (
    <section id="experience" className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Experience & Education
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            My journey in software development and continuous learning
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700"></div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative flex items-start ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 -ml-3 flex items-center justify-center">
                  <div
                    className={`w-6 h-6 rounded-full ${getBackgroundColor(
                      item.type
                    )} border-4 border-white dark:border-gray-900`}
                  ></div>
                </div>

                {/* Content */}
                <div
                  className={`ml-20 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <Card className="p-6 hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700">
                    <div className="flex items-start mb-4">
                      <div
                        className={`p-3 rounded-lg ${getBackgroundColor(
                          item.type
                        )} mr-4`}
                      >
                        <item.icon
                          className={`h-6 w-6 ${getIconColor(item.type)}`}
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {item.organization}
                        </p>
                        <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mt-1">
                          {item.period}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {item.description}
                    </p>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Achievements & Certifications
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center border border-gray-200 dark:border-gray-700">
              <Award className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Dean's List
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Academic excellence award for maintaining high GPA
              </p>
            </Card>
            <Card className="p-6 text-center border border-gray-200 dark:border-gray-700">
              <Award className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Web Development Certificate
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Completed comprehensive web development bootcamp
              </p>
            </Card>
            <Card className="p-6 text-center border border-gray-200 dark:border-gray-700">
              <Award className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                15+ Projects Completed
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Successfully delivered personal and client projects
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
