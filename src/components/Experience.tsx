import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { experiences } from '../data/portfolioData';

interface ExperienceProps {
  isDark: boolean;
}

export default function Experience({ isDark }: ExperienceProps) {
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
          Work Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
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
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h3
                    className={`text-2xl font-bold mb-2 transition-colors duration-300 ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {exp.company}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase
                      className={`w-5 h-5 transition-colors duration-300 ${
                        isDark ? 'text-blue-400' : 'text-blue-600'
                      }`}
                    />
                    <p
                      className={`text-lg font-medium transition-colors duration-300 ${
                        isDark ? 'text-blue-400' : 'text-blue-600'
                      }`}
                    >
                      {exp.role}
                    </p>
                  </div>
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
                        {exp.location}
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
                        {exp.period}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <ul className="space-y-3 mt-6">
                {exp.responsibilities.map((resp, idx) => (
                  <li
                    key={idx}
                    className={`flex gap-3 text-sm sm:text-base leading-relaxed transition-colors duration-300 ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}
                  >
                    <span
                      className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 transition-colors duration-300 ${
                        isDark ? 'bg-blue-400' : 'bg-blue-600'
                      }`}
                    ></span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
