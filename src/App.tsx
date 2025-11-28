import { useState } from 'react';
import { Navigation } from './components/navigation';
import { Footer } from './components/footer';
import { ProjectCard } from './components/project-card';
import { MobileBankingApp } from './projects/mobile-banking-app';
import { EcommerceDashboard } from './projects/e-commerce-dashboard';
import { FitnessTrackingApp } from './projects/fitness-tracking-app';
import { motion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';

type Page = 'home' | 'mobile-banking' | 'e-commerce' | 'fitness-app';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  if (currentPage === 'mobile-banking') {
    return <MobileBankingApp onNavigate={setCurrentPage} />;
  }

  if (currentPage === 'e-commerce') {
    return <EcommerceDashboard onNavigate={setCurrentPage} />;
  }

  if (currentPage === 'fitness-app') {
    return <FitnessTrackingApp onNavigate={setCurrentPage} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-full mx-auto mb-8 shadow-lg" />
            <h1 className="mb-6">
              Hi, I'm Gugu Mbatha
              <br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">UI/UX Designer</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-4">
              Designing with empathy, building with purpose.
            </p>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
              I believe great design is invisible—it solves problems before users know they exist. 
              With a human-centered approach, I transform complex challenges into delightful, 
              intuitive experiences that people love to use.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2">
                View My Work
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-3 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors flex items-center gap-2">
                <Download className="w-5 h-5" />
                Download CV
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="mb-4 text-center">Featured Work</h2>
            <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
              Case studies showcasing my process from research to final implementation—
              solving real problems for real people.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ProjectCard
                title="Mobile Banking App"
                description="Redesigning the mobile banking experience for Gen Z users with focus on financial literacy and smart saving features."
                category="Mobile App Design"
                year="2024"
                imageQuery="mobile banking app"
                onClick={() => setCurrentPage('mobile-banking')}
              />
              <ProjectCard
                title="E-commerce Dashboard"
                description="A comprehensive analytics dashboard for online merchants to track sales, inventory, and customer insights in real-time."
                category="Web Dashboard"
                year="2024"
                imageQuery="analytics dashboard"
                onClick={() => setCurrentPage('e-commerce')}
              />
              <ProjectCard
                title="Fitness Tracking App"
                description="Holistic wellness app combining workout tracking, nutrition planning, and mental health features in one seamless experience."
                category="Mobile App Design"
                year="2023"
                imageQuery="fitness workout app"
                onClick={() => setCurrentPage('fitness-app')}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Design Approach Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4 text-center">My Design Approach</h2>
            <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
              I follow a human-centered design process that ensures every solution is grounded in real user needs and validated through continuous feedback.
            </p>

            <div className="grid md:grid-cols-5 gap-8">
              {[
                {
                  step: '01',
                  title: 'Empathize',
                  description: 'Understanding users through research, interviews, and observation to uncover true needs and pain points.',
                  color: 'from-indigo-500 to-indigo-600'
                },
                {
                  step: '02',
                  title: 'Define',
                  description: 'Synthesizing research insights to clearly articulate the core problem worth solving.',
                  color: 'from-purple-500 to-purple-600'
                },
                {
                  step: '03',
                  title: 'Ideate',
                  description: 'Exploring creative solutions through brainstorming, sketching, and collaborative workshops.',
                  color: 'from-pink-500 to-pink-600'
                },
                {
                  step: '04',
                  title: 'Prototype',
                  description: 'Building interactive prototypes to bring ideas to life and enable meaningful testing.',
                  color: 'from-violet-500 to-violet-600'
                },
                {
                  step: '05',
                  title: 'Test',
                  description: 'Validating solutions with real users and iterating based on feedback and data.',
                  color: 'from-fuchsia-500 to-fuchsia-600'
                }
              ].map((phase) => (
                <motion.div
                  key={phase.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${phase.color} rounded-full mx-auto mb-4 flex items-center justify-center text-white shadow-lg`}>
                    {phase.step}
                  </div>
                  <h3 className="mb-3">{phase.title}</h3>
                  <p className="text-sm text-gray-600">{phase.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6">Who I Am</h2>
            <p className="text-xl text-gray-600 mb-8">
              I'm a UI/UX designer who believes that the best interfaces are the ones you don't notice. 
              My work is driven by curiosity, empathy, and a relentless pursuit of simplicity in the face of complexity.
            </p>
            <p className="text-lg text-gray-600">
              With a background in psychology and design, I bring a unique perspective to problem-solving—
              one that balances user emotions with business objectives, aesthetics with functionality, 
              and innovation with usability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-6">Let's Create Something Amazing</h2>
          <p className="text-xl mb-8 opacity-90">
            I'm currently open to new opportunities and exciting collaborations. 
            Whether you have a project in mind or just want to connect, I'd love to hear from you.
          </p>
          <button className="px-8 py-3 bg-white text-purple-600 rounded-lg hover:shadow-xl transition-all">
            Get In Touch
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
