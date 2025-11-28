import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Figma, Users, Lightbulb, PenTool, Layers, TestTube } from 'lucide-react';
import { Navigation } from '../components/navigation';
import { Footer } from '../components/footer';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface ProjectProps {
  onNavigate: (page: string) => void;
}

export function MobileBankingApp({ onNavigate }: ProjectProps) {
  const designStages = [
    {
      icon: Users,
      title: 'Empathize',
      description: 'Conducted 15 user interviews with Gen Z users (ages 18-25) to understand their banking habits, pain points, and financial goals. Discovered that 78% felt overwhelmed by traditional banking apps and wanted more guidance on saving and budgeting.'
    },
    {
      icon: Lightbulb,
      title: 'Define',
      description: 'Synthesized research insights to define the core problem: Young adults need a banking experience that not only manages their money but also educates and empowers them to build healthy financial habits without feeling judged or confused.'
    },
    {
      icon: PenTool,
      title: 'Ideate',
      description: 'Facilitated brainstorming sessions with the team, creating 50+ concepts for features. Prioritized ideas using impact/effort matrix, focusing on gamified savings goals, financial literacy content, and AI-powered spending insights.'
    },
    {
      icon: Layers,
      title: 'Prototype',
      description: 'Created low-fidelity wireframes, then high-fidelity prototypes in Figma. Designed an intuitive navigation system, playful micro-interactions, and a visual language that felt approachable yet trustworthy. Built interactive prototypes for usability testing.'
    },
    {
      icon: TestTube,
      title: 'Test',
      description: 'Ran 3 rounds of usability testing with 20 participants. Identified navigation issues in the savings goals feature and confusing language in budget setup. Iterated based on feedback, improving task success rate from 68% to 94%.'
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
            <h1 className="mb-6">Mobile Banking App for Gen Z</h1>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div>
                <div className="text-sm text-gray-500 mb-1">Role</div>
                <div>Lead Product Designer</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Timeline</div>
                <div>4 months (Jan - Apr 2024)</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Tools</div>
                <div>Figma, FigJam, Maze, Notion</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="https://www.figma.com/design/mobile-banking-app-gugumbatha"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Figma className="w-5 h-5" />
                View Figma File
              </a>
              <a
                href="https://mobile-banking-live.gugumbatha.com"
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
                src="https://images.unsplash.com/photo-1681826291722-70bd7e9e6fc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBiYW5raW5nJTIwYXBwfGVufDF8fHx8MTc2NDI1MTA5OHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Mobile Banking App Cover"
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
              FinTech startup NeoBank approached our team to redesign their mobile banking application 
              specifically for Gen Z users (ages 18-25). The existing app had low engagement rates and 
              high churn within the first 30 days of account opening.
            </p>
            <p>
              The company wanted to differentiate themselves in a crowded market by creating a banking 
              experience that not only managed money but also educated young adults on financial literacy, 
              helping them build healthy money habits early in life.
            </p>
            <p>
              <strong>Client:</strong> NeoBank (Fintech Startup)
              <br />
              <strong>Project Goal:</strong> Increase 30-day retention from 45% to 70% and improve daily active usage
              <br />
              <strong>Target Audience:</strong> Gen Z users (18-25 years old) who are new to independent banking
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
              Young adults transitioning to independent banking feel overwhelmed by traditional banking 
              apps that assume financial literacy and offer little guidance, leading to anxiety around 
              money management and eventual disengagement with the platform.
            </p>
          </div>
          
          <h3 className="mb-4">Key Pain Points Identified:</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h4 className="mb-3">Lack of Guidance</h4>
              <p className="text-gray-600">
                Users felt lost when trying to set up budgets or savings goals. They didn't know where 
                to start or what "good" looked like for their age group.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h4 className="mb-3">Intimidating UI</h4>
              <p className="text-gray-600">
                Traditional banking interfaces with dense information and financial jargon made users 
                feel inadequate and anxious about their financial situation.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h4 className="mb-3">No Educational Support</h4>
              <p className="text-gray-600">
                Users wanted to learn about personal finance but found no resources within their banking 
                app, forcing them to seek information elsewhere.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h4 className="mb-3">Boring Experience</h4>
              <p className="text-gray-600">
                The app felt like a chore to use. There was no motivation or reward for positive 
                financial behaviors, leading to low engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-16 px-6 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-6">Proposed Solution</h2>
          <p className="text-xl mb-8 opacity-90">
            A redesigned mobile banking experience that combines essential banking features with 
            educational content, gamified savings goals, and AI-powered insights to help Gen Z users 
            build confidence and healthy financial habits.
          </p>
          
          <h3 className="mb-4">Key Features:</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <h4 className="mb-2">Smart Savings Goals</h4>
              <p className="opacity-90">
                Visual, gamified savings goals with progress tracking and celebratory milestones to 
                motivate consistent saving behavior.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <h4 className="mb-2">Financial Insights</h4>
              <p className="opacity-90">
                AI-powered spending analysis with personalized tips and actionable recommendations 
                delivered in friendly, non-judgmental language.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <h4 className="mb-2">Learn as You Go</h4>
              <p className="opacity-90">
                Contextual financial literacy content embedded throughout the app, teaching concepts 
                exactly when users need them.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <h4 className="mb-2">Simplified Dashboard</h4>
              <p className="opacity-90">
                Clean, visual overview of finances with easy-to-understand charts and quick actions 
                for common tasks.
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
            Following the five stages of design thinking, I approached this project with a 
            user-centered methodology to ensure the solution truly met user needs.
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
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <stage.icon className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
                <div>
                  <div className="text-sm text-blue-600 mb-1">Stage {index + 1}</div>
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
                  alt="User Research"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h4>User Research & Interviews</h4>
                <p className="text-gray-600 text-sm">15 in-depth interviews with target users</p>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden border border-gray-200">
              <div className="aspect-video">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1715528233539-5fe70a4e0d71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlZnJhbWUlMjBza2V0Y2hlc3xlbnwxfHx8fDE3NjQzMTIyMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Wireframes"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h4>Wireframing & Sketches</h4>
                <p className="text-gray-600 text-sm">Low-fidelity explorations of key flows</p>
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
            High-fidelity mockups showcasing the key screens and interactions of the redesigned 
            mobile banking experience.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div key={num} className="bg-gray-100 aspect-[9/16] rounded-xl overflow-hidden">
                <ImageWithFallback
                  src={`https://images.unsplash.com/photo-1681826291722-70bd7e9e6fc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=711&q=80`}
                  alt={`App Screen ${num}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-xl">
            <h3 className="mb-4 text-center">Key Design Decisions</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="mb-2">Visual Language</h4>
                <p className="text-gray-600">
                  Used playful illustrations and friendly colors to make banking feel approachable 
                  while maintaining trust through clean layouts and clear hierarchy.
                </p>
              </div>
              <div>
                <h4 className="mb-2">Micro-interactions</h4>
                <p className="text-gray-600">
                  Added delightful animations for goal completions and positive actions to create 
                  emotional connections and celebrate user progress.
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
              <div className="text-5xl mb-2">72%</div>
              <div className="text-gray-400">30-day retention rate</div>
              <div className="text-sm text-green-400 mt-1">+27% from baseline</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-2">3.2x</div>
              <div className="text-gray-400">Increase in daily active users</div>
              <div className="text-sm text-green-400 mt-1">220% improvement</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-2">4.7</div>
              <div className="text-gray-400">App Store rating</div>
              <div className="text-sm text-green-400 mt-1">Up from 3.2</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur p-6 rounded-xl mb-8">
            <h3 className="mb-4">User Feedback</h3>
            <div className="space-y-4">
              <p className="italic opacity-90">
                "This is the first banking app that doesn't make me feel dumb about money. The tips 
                are actually helpful!" - Sarah, 22
              </p>
              <p className="italic opacity-90">
                "I love seeing my savings goals grow. It's like a game but with real money!" - Marcus, 20
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-4">Lessons Learned</h3>
            <ul className="space-y-2 opacity-90">
              <li>• Gamification works, but it must be authentic and tied to real value</li>
              <li>• Financial literacy content needs to be bite-sized and contextual</li>
              <li>• Testing early and often prevented major usability issues at launch</li>
              <li>• Language matters—removing jargon significantly improved user confidence</li>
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
              onClick={() => onNavigate('e-commerce')}
              className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              Next Project: E-commerce Dashboard →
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
