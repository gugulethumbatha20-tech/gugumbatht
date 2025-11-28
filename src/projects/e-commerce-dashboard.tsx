import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Figma, Users, Lightbulb, PenTool, Layers, TestTube } from 'lucide-react';
import { Navigation } from '../components/navigation';
import { Footer } from '../components/footer';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface ProjectProps {
  onNavigate: (page: string) => void;
}

export function EcommerceDashboard({ onNavigate }: ProjectProps) {
  const designStages = [
    {
      icon: Users,
      title: 'Empathize',
      description: 'Interviewed 12 small business owners and analyzed their current workflows. Found that merchants spent 2-3 hours daily switching between multiple tools to understand their business performance. They felt overwhelmed by data but starved for actionable insights.'
    },
    {
      icon: Lightbulb,
      title: 'Define',
      description: 'Defined the core challenge: Small e-commerce business owners need a unified dashboard that transforms complex data into clear, actionable insights without requiring analytics expertise, so they can make confident business decisions quickly.'
    },
    {
      icon: PenTool,
      title: 'Ideate',
      description: 'Conducted design studio sessions with stakeholders and users. Explored various data visualization approaches, information architecture models, and interaction patterns. Created 30+ concepts for dashboard layouts and prioritized features using MoSCoW method.'
    },
    {
      icon: Layers,
      title: 'Prototype',
      description: 'Built interactive prototypes with multiple fidelity levels—from paper sketches to clickable Figma prototypes. Focused on creating a modular dashboard system where users could customize their view. Designed a comprehensive design system for consistency across all modules.'
    },
    {
      icon: TestTube,
      title: 'Test',
      description: 'Conducted task-based usability testing with 8 merchants across 3 iterations. Measured time-to-insight and task completion rates. Refined data visualization clarity, improved navigation structure, and simplified complex features based on feedback.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Back Button */}
      <div className="pt-24 px-6">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Portfolio
          </button>
        </div>
      </div>

      {/* Project Header */}
      <section className="px-6 pb-12">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="mb-6">E-commerce Analytics Dashboard</h1>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div>
                <div className="text-sm text-gray-500 mb-1">Role</div>
                <div>Senior UX Designer</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Timeline</div>
                <div>6 months (May - Oct 2024)</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Tools</div>
                <div>Figma, Hotjar, Amplitude, Miro</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="https://www.figma.com/design/ecommerce-dashboard-gugumbatha"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Figma className="w-5 h-5" />
                View Figma File
              </a>
              <a
                href="https://dashboard-live.gugumbatha.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors flex items-center gap-2"
              >
                <ExternalLink className="w-5 h-5" />
                Visit Live Site
              </a>
            </div>

            <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFseXRpY3MlMjBkYXNoYm9hcmQlMjBzY3JlZW58ZW58MXx8fHwxNzY0MjU3NDY4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="E-commerce Dashboard Cover"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Brief */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-6">Project Brief</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              ShopFlow, a B2B SaaS platform serving 10,000+ small to medium e-commerce businesses, 
              identified a critical gap in their product offering. While they provided robust sales 
              and inventory management tools, merchants lacked visibility into their business performance 
              and struggled to make data-driven decisions.
            </p>
            <p>
              The company tasked our team with designing a comprehensive analytics dashboard that would 
              consolidate data from multiple sources (sales, inventory, marketing, customer behavior) 
              into a single, intuitive interface that non-technical users could understand and act upon.
            </p>
            <p>
              <strong>Client:</strong> ShopFlow (B2B SaaS Platform)
              <br />
              <strong>Project Goal:</strong> Increase user engagement with analytics features and reduce churn 
              by providing actionable business insights
              <br />
              <strong>Target Audience:</strong> Small to medium e-commerce business owners with limited 
              technical and analytics expertise
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-6">Problem Statement</h2>
          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mb-6">
            <p className="text-lg">
              E-commerce business owners are drowning in data from multiple platforms but lack a unified 
              view of their business health. They need to make strategic decisions quickly but spend hours 
              manually compiling reports, leading to missed opportunities and reactive rather than proactive 
              business management.
            </p>
          </div>
          
          <h3 className="mb-4">Research Insights:</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h4 className="mb-3">Fragmented Tools</h4>
              <p className="text-gray-600">
                Merchants used an average of 5-7 different tools daily (Shopify, Google Analytics, 
                Facebook Ads, email platforms, etc.) with no unified dashboard.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h4 className="mb-3">Analysis Paralysis</h4>
              <p className="text-gray-600">
                When presented with raw data, 70% of users felt overwhelmed and didn't know which 
                metrics mattered most for their business decisions.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h4 className="mb-3">Time Consuming</h4>
              <p className="text-gray-600">
                Business owners spent 2-3 hours daily creating manual reports and spreadsheets to 
                understand their performance—time better spent on growth activities.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h4 className="mb-3">Reactive Decision Making</h4>
              <p className="text-gray-600">
                Without real-time insights, merchants discovered problems (stock issues, conversion 
                drops) too late to take preventive action.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-16 px-6 bg-purple-600 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-6">Proposed Solution</h2>
          <p className="text-xl mb-8 opacity-90">
            An intelligent, customizable analytics dashboard that aggregates data from multiple sources, 
            presents insights in plain language, and provides actionable recommendations to help merchants 
            make confident business decisions in minutes, not hours.
          </p>
          
          <h3 className="mb-4">Key Features:</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <h4 className="mb-2">Smart Insights Engine</h4>
              <p className="opacity-90">
                AI-powered system that automatically identifies trends, anomalies, and opportunities, 
                presenting findings in plain English with recommended actions.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <h4 className="mb-2">Unified Performance View</h4>
              <p className="opacity-90">
                Single dashboard consolidating sales, inventory, marketing, and customer data with 
                customizable widgets for different business needs.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <h4 className="mb-2">Real-time Alerts</h4>
              <p className="opacity-90">
                Proactive notifications for critical business events like inventory warnings, unusual 
                sales patterns, or conversion rate drops.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <h4 className="mb-2">Comparative Analytics</h4>
              <p className="opacity-90">
                Benchmark performance against industry standards and past periods with clear visual 
                indicators showing what's working and what needs attention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Design Thinking Process */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-4 text-center">Design Thinking Process</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            A systematic approach to understanding merchant needs and designing a dashboard that 
            transforms complex data into actionable insights.
          </p>

          <div className="space-y-8">
            {designStages.map((stage, index) => (
              <motion.div
                key={stage.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 bg-white p-6 rounded-xl border border-gray-200"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                    <stage.icon className="w-8 h-8 text-purple-600" />
                  </div>
                </div>
                <div>
                  <div className="text-sm text-purple-600 mb-1">Stage {index + 1}</div>
                  <h3 className="mb-3">{stage.title}</h3>
                  <p className="text-gray-600">{stage.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Images */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-12 text-center">Design Process Artifacts</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl overflow-hidden border border-gray-200">
              <div className="aspect-video">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1582601231162-132ca60713d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcmVzZWFyY2glMjBpbnRlcnZpZXd8ZW58MXx8fHwxNzY0MjUyNzU5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Merchant Interviews"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h4>Merchant Interviews</h4>
                <p className="text-gray-600 text-sm">12 in-depth sessions with business owners</p>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden border border-gray-200">
              <div className="aspect-video">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1624066969854-d325180e1670?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBwcm90b3R5cGV8ZW58MXx8fHwxNzY0MzQ4ODIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Prototypes"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h4>Interactive Prototypes</h4>
                <p className="text-gray-600 text-sm">Multiple iterations tested with users</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Screens */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-4 text-center">Final Designs</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            A comprehensive dashboard system with modular widgets, intelligent insights, and 
            customizable views for different business needs.
          </p>

          <div className="space-y-8">
            {/* Main Dashboard */}
            <div className="bg-gray-100 rounded-xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200&h=800&q=80"
                alt="Main Dashboard"
                className="w-full object-cover"
              />
            </div>

            {/* Additional Screens */}
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((num) => (
                <div key={num} className="bg-gray-100 aspect-video rounded-xl overflow-hidden">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&h=600&q=80"
                    alt={`Dashboard View ${num}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-purple-50 to-blue-50 p-8 rounded-xl">
            <h3 className="mb-4 text-center">Design System Highlights</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="mb-2">Modular Components</h4>
                <p className="text-gray-600">
                  Created 40+ reusable dashboard widgets that merchants can arrange based on their 
                  priorities and workflow.
                </p>
              </div>
              <div>
                <h4 className="mb-2">Data Visualization</h4>
                <p className="text-gray-600">
                  Designed custom chart types optimized for quick comprehension with color-coding 
                  for positive/negative trends.
                </p>
              </div>
              <div>
                <h4 className="mb-2">Responsive Design</h4>
                <p className="text-gray-600">
                  Fully responsive layouts that work seamlessly from mobile to large desktop displays 
                  for on-the-go access.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-16 px-6 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-12 text-center">Outcomes & Impact</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-5xl mb-2">85%</div>
              <div className="text-gray-400">Daily active dashboard users</div>
              <div className="text-sm text-green-400 mt-1">From 23% baseline</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-2">40min</div>
              <div className="text-gray-400">Average time saved daily</div>
              <div className="text-sm text-green-400 mt-1">Previously 2-3 hours</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-2">18%</div>
              <div className="text-gray-400">Reduction in churn</div>
              <div className="text-sm text-green-400 mt-1">Quarter over quarter</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur p-6 rounded-xl mb-8">
            <h3 className="mb-4">Merchant Testimonials</h3>
            <div className="space-y-4">
              <p className="italic opacity-90">
                "This dashboard has completely changed how I run my business. I can see everything I 
                need at a glance and actually understand what the data means." - Jennifer, Fashion Boutique Owner
              </p>
              <p className="italic opacity-90">
                "The insights are gold. I caught a conversion issue on my checkout page within hours 
                instead of weeks. That alone saved me thousands." - Michael, Electronics Retailer
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-4">Key Learnings</h3>
            <ul className="space-y-2 opacity-90">
              <li>• Less is more—users preferred fewer, more relevant metrics over comprehensive data dumps</li>
              <li>• Plain language explanations dramatically increased feature adoption</li>
              <li>• Customization is essential—different businesses need different metrics prioritized</li>
              <li>• Real-time data beats perfect data—merchants valued timeliness over 100% accuracy</li>
              <li>• Mobile access was critical for busy business owners checking metrics throughout the day</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Next Project */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="mb-8">Explore More Projects</h3>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => onNavigate('fitness-app')}
              className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              Next Project: Fitness Tracking App →
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="px-8 py-3 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
