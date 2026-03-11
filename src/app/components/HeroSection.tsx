import { Button } from "./ui/button";
import { ArrowRight, Mail } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import profile from "@/assets/My-Profile.jpg"
export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 pt-16 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white">
                Hi, I'm <span className="text-blue-600 dark:text-blue-400">Vorn Vanda</span>
              </h1>
              <p className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300">
                Software Development Student
              </p>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Specializing in UI/UX Design & Web Development
              </p>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl">
              Passionate about creating beautiful, functional, and user-centered digital experiences. 
              I combine creativity with technical skills to build innovative solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => scrollToSection("projects")}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                View Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("contact")}
              >
                <Mail className="mr-2 h-5 w-5" />
                Contact Me
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="aspect-square rounded-full overflow-hidden border-4 border-blue-600 dark:border-blue-400 shadow-2xl">
                <ImageWithFallback
                  src={profile}
                  alt="Vorn Vanda"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-blue-600 dark:bg-blue-500 text-white px-6 py-3 rounded-lg shadow-lg">
                <p className="font-semibold">Available for Work</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}