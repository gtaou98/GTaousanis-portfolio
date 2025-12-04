import { Code, Database, Palette, Wrench } from 'lucide-react';

function Skills() {
  const skillCategories = [
    {
      icon: Code,
      title: 'Frontend',
      color: 'blue',
      skills: ['React', 'TypeScript', 'Vue.js', 'Next.js', 'Tailwind CSS', 'HTML5/CSS3']
    },
    {
      icon: Database,
      title: 'Backend',
      color: 'green',
      skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL']
    },
    {
      icon: Wrench,
      title: 'Tools & Others',
      color: 'orange',
      skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'Jest', 'Webpack']
    },
    {
      icon: Palette,
      title: 'Design',
      color: 'pink',
      skills: ['Figma', 'UI/UX', 'Responsive Design', 'Accessibility', 'Animation', 'Wireframing']
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      orange: 'bg-orange-100 text-orange-600',
      pink: 'bg-pink-100 text-pink-600'
    };
    return colors[color as keyof typeof colors];
  };

  const getHoverClasses = (color: string) => {
    const colors = {
      blue: 'hover:border-blue-600',
      green: 'hover:border-green-600',
      orange: 'hover:border-orange-600',
      pink: 'hover:border-pink-600'
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern web applications from concept to deployment
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className={`bg-white border-2 border-gray-200 rounded-xl p-6 transition-all hover:shadow-xl ${getHoverClasses(category.color)}`}
              >
                <div className={`inline-flex p-3 rounded-lg ${getColorClasses(category.color)} mb-4`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {category.title}
                </h3>
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Always Learning, Always Growing
          </h3>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            Technology evolves rapidly, and so do I. I'm constantly exploring new tools,
            frameworks, and methodologies to deliver cutting-edge solutions.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Skills;
