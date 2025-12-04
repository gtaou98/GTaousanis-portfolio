import { Code2, ArrowDown, Github, Linkedin, Download } from 'lucide-react';

function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 text-white relative"
    >
      <div className="absolute inset-0 bg-black/10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-white/20 backdrop-blur-sm rounded-full animate-pulse"></div>
            <img
              src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="Giorgos Taousanis"
              className="relative w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white/30 shadow-2xl"
            />
          </div>
        </div>

        <p className="text-lg md:text-xl font-semibold text-blue-100 mb-4 tracking-wide uppercase">
          Digital Solutions Architect
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Giorgos Taousanis
        </h1>

        <p className="text-2xl md:text-3xl font-light text-blue-50 mb-8">
          Full Stack Web Developer & Creative Problem Solver
        </p>

        <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
          Crafting modern, responsive web applications with cutting-edge technologies.
          Turning ideas into elegant solutions.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <button
            onClick={() => scrollToSection('projects')}
            className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105"
          >
            Get In Touch
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <a
            href="https://github.com/gtaou98"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900/50 backdrop-blur-sm border-2 border-white/30 text-white rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all transform hover:scale-105"
          >
            <Github size={20} />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/georgios-taousanis-368148295/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900/50 backdrop-blur-sm border-2 border-white/30 text-white rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all transform hover:scale-105"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>
        </div>

        <div className="flex justify-center gap-4 mb-16">
          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white/10 backdrop-blur-sm border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105 shadow-lg"
          >
            <Download size={20} />
            View Resume
          </a>
        </div>

        <button
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <ArrowDown size={32} />
        </button>
      </div>
    </section>
  );
}

export default Hero;
