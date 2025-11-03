import { Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface FooterProps {
  isDark: boolean;
}

export default function Footer({ isDark }: FooterProps) {
  return (
    <footer
      className={`py-8 border-t transition-colors duration-300 ${
        isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4">
          <p
            className={`text-sm flex items-center gap-2 transition-colors duration-300 ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by{' '}
            {personalInfo.name}
          </p>
          <p
            className={`text-xs transition-colors duration-300 ${
              isDark ? 'text-gray-500' : 'text-gray-500'
            }`}
          >
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
