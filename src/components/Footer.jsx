import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gradient-to-r from-blue-50 to-sky-100 text-gray-700 text-sm py-6 mt-10 md:mt-12 shadow-inner border-t border-blue-200">
      <div className="container mx-auto px-4 text-center">
        <p>&copy; {currentYear} WeatherPro. All rights reserved.</p>
        
        <p className="mt-1">
          Design and Developed by{' '}
          <a
            href="https://github.com/pragadasunil"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 transition-colors duration-200 font-medium"
          >
            Sunil Pragada
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
