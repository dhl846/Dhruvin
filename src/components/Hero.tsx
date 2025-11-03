import { User } from 'lucide-react';
import { personalInfo, summary } from '../data/portfolioData';

interface HeroProps {
  isDark: boolean;
}

export default function Hero({ isDark }: HeroProps) {
  return (
    <section
      className={`py-12 lg:py-20 transition-colors duration-300 ${
        isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-cyan-50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative group">
              <div
                className={`absolute -inset-1 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-500 ${
                  isDark
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600'
                    : 'bg-gradient-to-r from-blue-400 to-cyan-400'
                }`}
              ></div>
              <div
                className={`relative w-64 h-64 rounded-full overflow-hidden border-4 transition-colors duration-300 ${
                  isDark ? 'border-gray-800' : 'border-white'
                }`}
              >
                <div
                  className={`w-full h-full flex items-center justify-center transition-colors duration-300 ${
                    isDark
                      ? 'bg-gradient-to-br from-gray-800 to-gray-700'
                      : 'bg-gradient-to-br from-gray-200 to-gray-300'
                  }`}
                >
                  <User
                    className={`w-32 h-32 transition-colors duration-300 ${
                      isDark ? 'text-gray-600' : 'text-gray-400'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6 animate-fade-in">
            <div>
              <h1
                className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 transition-colors duration-300 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                {personalInfo.name}
              </h1>
              <p
                className={`text-xl sm:text-2xl font-medium mb-6 transition-colors duration-300 ${
                  isDark
                    ? 'bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'
                    : 'bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent'
                }`}
              >
                {personalInfo.title}
              </p>
            </div>

            <div
              className={`p-6 rounded-lg transition-all duration-300 ${
                isDark
                  ? 'bg-gray-800/50 border border-gray-700'
                  : 'bg-white/80 border border-gray-200 shadow-lg'
              }`}
            >
              <h2
                className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                Professional Summary
              </h2>
              <div className="space-y-3">
                {summary.map((point, index) => (
                  <p
                    key={index}
                    className={`text-base leading-relaxed transition-colors duration-300 ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}
                    style={{
                      animation: `slideUp 0.5s ease-out ${index * 0.1}s both`,
                    }}
                  >
                    {point}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
