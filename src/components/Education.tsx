import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { education } from '../data/portfolioData';

interface EducationProps {
  isDark: boolean;
}

export default function Education({ isDark }: EducationProps) {
  return (
    <section
      className={`py-16 transition-colors duration-300 ${
        isDark ? 'bg-gray-800' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className={`text-3xl sm:text-4xl font-bold mb-12 text-center transition-colors duration-300 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          Education
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg transition-all duration-300 hover:scale-[1.02] ${
                isDark
                  ? 'bg-gray-900/50 border border-gray-700 hover:border-blue-500'
                  : 'bg-gray-50 border border-gray-200 hover:border-blue-400 hover:shadow-xl'
              }`}
              style={{
                animation: `slideUp 0.6s ease-out ${index * 0.2}s both`,
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-lg transition-colors duration-300 ${
                    isDark ? 'bg-blue-500/20' : 'bg-blue-100'
                  }`}
                >
                  <GraduationCap
                    className={`w-6 h-6 transition-colors duration-300 ${
                      isDark ? 'text-blue-400' : 'text-blue-600'
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <h3
                    className={`text-xl font-bold mb-2 transition-colors duration-300 ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {edu.institution}
                  </h3>
                  <p
                    className={`text-base font-medium mb-3 transition-colors duration-300 ${
                      isDark ? 'text-blue-400' : 'text-blue-600'
                    }`}
                  >
                    {edu.degree}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin
                        className={`w-4 h-4 transition-colors duration-300 ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}
                      />
                      <span
                        className={`transition-colors duration-300 ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}
                      >
                        {edu.location}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar
                        className={`w-4 h-4 transition-colors duration-300 ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}
                      />
                      <span
                        className={`transition-colors duration-300 ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}
                      >
                        {edu.period}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
