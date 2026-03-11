import { GraduationCap, Code, Palette, Heart } from "lucide-react";
import { Card } from "./ui/card";

export function AboutSection() {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Education",
      description: "Currently pursuing Software Development with a focus on modern web technologies",
    },
    {
      icon: Code,
      title: "Development",
      description: "Building responsive web applications using cutting-edge frameworks and tools",
    },
    {
      icon: Palette,
      title: "Design",
      description: "Creating intuitive and aesthetically pleasing user interfaces and experiences",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "Constantly learning and staying updated with the latest technology trends",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A passionate developer dedicated to creating impactful digital solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Hello! I'm Vorn Vanda, a dedicated Software Development student with a deep passion 
              for technology and design. My journey into programming began with a curiosity about 
              how websites and applications work, which quickly evolved into a commitment to master 
              the craft.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I specialize in creating seamless user experiences through clean code and thoughtful 
              design. Whether it's building a complex web application or designing an intuitive 
              interface, I approach each project with enthusiasm and attention to detail.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              When I'm not coding, I enjoy exploring new technologies, contributing to open-source 
              projects, and sharing knowledge with the developer community. I believe in continuous 
              learning and always strive to improve my skills.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700"
              >
                <item.icon className="h-10 w-10 text-blue-600 dark:text-blue-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
