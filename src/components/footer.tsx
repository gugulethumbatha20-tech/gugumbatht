import { Linkedin, Mail, Github, Dribbble } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="mb-4">Gugu Mbatha</h3>
            <p className="text-gray-400">
              UI/UX Designer crafting meaningful, human-centered digital experiences.
            </p>
          </div>
          
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2 text-gray-400">
              <a href="#home" className="hover:text-white transition-colors">Home</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#work" className="hover:text-white transition-colors">Work</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>

          <div>
            <h4 className="mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="https://linkedin.com/in/gugumbatha" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:gugu.mbatha@email.com" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 transition-all">
                <Mail className="w-5 h-5" />
              </a>
              <a href="https://github.com/gugumbatha" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://dribbble.com/gugumbatha" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 transition-all">
                <Dribbble className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>© 2024 Gugu Mbatha. All rights reserved. Designed with empathy, built with purpose.</p>
        </div>
      </div>
    </footer>
  );
}
