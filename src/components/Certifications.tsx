import { Award, Calendar } from 'lucide-react';
import { certifications } from '../data/portfolioData';

interface CertificationsProps {
  isDark: boolean;
}

export default function Certifications({ isDark }: CertificationsProps) {
  return (
    <section
      className={`py-16 transition-colors duration-300 ${
        isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-cyan-50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className={`text-3xl sm:text-4xl font-bold mb-12 text-center transition-colors duration-300 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          Certifications & Recognitions
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg transition-all duration-300 hover:scale-[1.05] ${
                isDark
                  ? 'bg-gray-800/50 border border-gray-700 hover:border-yellow-500'
                  : 'bg-white border border-gray-200 hover:border-yellow-400 hover:shadow-xl'
              }`}
              style={{
                animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="flex flex-col items-center text-center">
                <div
                  className={`p-4 rounded-full mb-4 transition-colors duration-300 ${
                    isDark ? 'bg-yellow-500/20' : 'bg-yellow-100'
                  }`}
                >
                  <Award
                    className={`w-8 h-8 transition-colors duration-300 ${
                      isDark ? 'text-yellow-400' : 'text-yellow-600'
                    }`}
                  />
                </div>
                <h3
                  className={`text-lg font-bold mb-2 transition-colors duration-300 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {cert.title}
                </h3>
                <p
                  className={`text-sm mb-3 transition-colors duration-300 ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {cert.issuer}
                </p>
                <div className="flex items-center gap-2">
                  <Calendar
                    className={`w-4 h-4 transition-colors duration-300 ${
                      isDark ? 'text-gray-500' : 'text-gray-500'
                    }`}
                  />
                  <span
                    className={`text-sm transition-colors duration-300 ${
                      isDark ? 'text-gray-500' : 'text-gray-500'
                    }`}
                  >
                    {cert.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
