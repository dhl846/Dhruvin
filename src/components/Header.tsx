import { Mail, Phone, Linkedin, Github } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeaderProps {
  isDark: boolean;
}

export default function Header({ isDark }: HeaderProps) {
  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b transition-all duration-300 ${
        isDark
          ? 'bg-gray-900/90 border-gray-800'
          : 'bg-white/90 border-gray-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold transition-colors duration-300 ${
                isDark
                  ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white'
                  : 'bg-gradient-to-br from-blue-600 to-cyan-600 text-white'
              }`}
            >
              {personalInfo.name.charAt(0)}
            </div>
            <div>
              <h1
                className={`text-xl font-bold transition-colors duration-300 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                {personalInfo.name}
              </h1>
              <p
                className={`text-sm transition-colors duration-300 ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                {personalInfo.title}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href={`mailto:${personalInfo.email}`}
              className={`flex items-center gap-2 hover:scale-105 transition-transform duration-200 ${
                isDark ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">{personalInfo.email}</span>
            </a>
            <a
              href={`tel:${personalInfo.phone}`}
              className={`flex items-center gap-2 hover:scale-105 transition-transform duration-200 ${
                isDark ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">{personalInfo.phone}</span>
            </a>
            <a
              href={`https://${personalInfo.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 hover:scale-105 transition-transform duration-200 ${
                isDark ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`https://${personalInfo.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 hover:scale-105 transition-transform duration-200 ${
                isDark ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
