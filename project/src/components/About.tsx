import { Briefcase, GraduationCap, Award } from 'lucide-react';

function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              I'm Giorgos Taousanis, a passionate web developer with expertise in building modern, scalable web applications.
              With a focus on clean code and user experience, I transform complex problems into elegant solutions.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Based in Thessaloniki, Greece, my journey in web development has equipped me with a diverse skill set spanning frontend frameworks,
              backend systems, and cloud technologies. I'm committed to staying current with industry trends and
              best practices.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-blue-600">
                <Award size={20} />
                <span className="font-semibold">5+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2 text-blue-600">
                <Briefcase size={20} />
                <span className="font-semibold">50+ Projects Completed</span>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Code2 className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Web Development
                  </h3>
                  <p className="text-gray-600">
                    Building responsive, performant web applications using modern frameworks and best practices.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-100 rounded-lg">
                  <GraduationCap className="text-cyan-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Continuous Learning
                  </h3>
                  <p className="text-gray-600">
                    Always staying up-to-date with the latest technologies and development methodologies.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Briefcase className="text-green-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Client Focused
                  </h3>
                  <p className="text-gray-600">
                    Delivering high-quality solutions that exceed expectations and drive business results.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Code2({ className, size }: { className?: string; size: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

export default About;
