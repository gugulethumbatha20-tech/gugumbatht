import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Figma, Users, Lightbulb, PenTool, Layers, TestTube } from 'lucide-react';
import { Navigation } from '../components/navigation';
import { Footer } from '../components/footer';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface ProjectProps {
  onNavigate: (page: string) => void;
}

export function FitnessTrackingApp({ onNavigate }: ProjectProps) {
  const designStages = [
    {
      icon: Users,
      title: 'Empathize',
      description: 'Conducted extensive research with 20 fitness enthusiasts across different experience levels. Discovered that while users tracked workouts and nutrition separately, they struggled to see the connection between different wellness aspects. Mental health and recovery were often neglected despite being crucial for overall wellness.'
    },
    {
      icon: Lightbulb,
      title: 'Define',
      description: 'Synthesized findings into a clear problem statement: Fitness enthusiasts need a holistic wellness platform that connects physical activity, nutrition, mental health, and recovery in one place, helping them understand how each aspect influences their overall well-being rather than treating them as isolated activities.'
    },
    {
      icon: PenTool,
      title: 'Ideate',
      description: 'Brainstormed with cross-functional team including nutritionists and fitness trainers. Generated 60+ ideas for features and interaction models. Used dot voting to prioritize concepts that truly integrated different wellness dimensions. Sketched various approaches to visualizing holistic health data.'
    },
    {
      icon: Layers,
      title: 'Prototype',
      description: 'Created progressive prototypes starting with paper wireframes, moving to low-fi digital mockups, and finally high-fidelity interactive prototypes. Designed a unique "wellness score" algorithm that synthesized data from multiple health dimensions. Built comprehensive design system with adaptive color themes based on user goals.'
    },
    {
      icon: TestTube,
      title: 'Test',
      description: 'Ran 4 testing rounds with 25 participants including first-time users and fitness veterans. Tested comprehension of wellness score, ease of logging activities, and overall value proposition. Iterated on information architecture after users struggled to find recovery features. Simplified onboarding from 8 steps to 4.'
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
            <h1 className="mb-6">Holistic Fitness & Wellness App</h1>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div>
                <div className="text-sm text-gray-500 mb-1">Role</div>
                <div>Lead Product Designer</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Timeline</div>
                <div>5 months (Aug - Dec 2023)</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Tools</div>
                <div>Figma, Principle, UserTesting, Dovetail</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="https://www.figma.com/design/wellness-app-gugumbatha"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Figma className="w-5 h-5" />
                View Figma File
              </a>
              <a
                href="https://wellness-live.gugumbatha.com"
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
                src="https://images.unsplash.com/photo-1758599881121-c31bde092252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwd29ya291dCUyMG1vYmlsZXxlbnwxfHx8fDE3NjQzNDg4MjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fitness App Cover"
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
              Vitality Wellness, a health tech startup, identified a gap in the fitness app market. 
              While numerous apps focused on individual aspects of wellness (workout tracking, calorie 
              counting, meditation), none provided a truly integrated experience that helped users 
              understand how these elements work together.
            </p>
            <p>
              The company's vision was to create a comprehensive wellness platform that treated health 
              holistically—combining workout tracking, nutrition planning, mental wellness, sleep tracking, 
              and recovery metrics in a single, cohesive experience. They wanted to help users see the 
              bigger picture of their health journey.
            </p>
            <p>
              <strong>Client:</strong> Vitality Wellness (Health Tech Startup)
              <br />
              <strong>Project Goal:</strong> Create an MVP that demonstrates the value of holistic wellness 
              tracking and achieves 10,000 sign-ups in the first 3 months
              <br />
              <strong>Target Audience:</strong> Health-conscious individuals (25-45) who are already engaged 
              in fitness but want better insights and a more comprehensive approach
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-6">Problem Statement</h2>
          <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-r-lg mb-6">
            <p className="text-lg">
              Fitness enthusiasts use multiple disconnected apps to track different aspects of their 
              health, making it difficult to understand how workout intensity, nutrition, sleep, and 
              stress levels influence each other. This fragmentation leads to incomplete insights and 
              difficulty optimizing their overall wellness strategy.
            </p>
          </div>
          
          <h3 className="mb-4">User Pain Points:</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h4 className="mb-3">App Fatigue</h4>
              <p className="text-gray-600">
                Users juggled 4-6 different apps (Strava, MyFitnessPal, Headspace, Sleep Cycle) but 
                none talked to each other, creating data silos and duplicate data entry.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h4 className="mb-3">Missing Connections</h4>
              <p className="text-gray-600">
                Users couldn't see how poor sleep affected workout performance or how stress impacted 
                eating habits. Each metric existed in isolation.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h4 className="mb-3">Neglected Recovery</h4>
              <p className="text-gray-600">
                85% of users tracked workouts but ignored recovery metrics like rest days, stretching, 
                and stress management, leading to burnout and injuries.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h4 className="mb-3">Overwhelming Data</h4>
              <p className="text-gray-600">
                With data scattered across platforms, users struggled to see their overall progress 
                or understand what changes would have the most impact on their goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-16 px-6 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-6">Proposed Solution</h2>
          <p className="text-xl mb-8 opacity-90">
            A unified wellness platform that integrates workout tracking, nutrition planning, mental 
            wellness, and recovery metrics into a single app with an AI-powered "Wellness Score" that 
            shows how each dimension contributes to overall health and provides personalized recommendations.
          </p>
          
          <h3 className="mb-4">Core Features:</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <h4 className="mb-2">Unified Dashboard</h4>
              <p className="opacity-90">
                Holistic view showing how physical activity, nutrition, sleep, and mental wellness 
                interact, with visual connections between related metrics.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <h4 className="mb-2">Wellness Score</h4>
              <p className="opacity-90">
                Daily score (0-100) that synthesizes data from all wellness dimensions, helping users 
                quickly understand their overall health status and trends.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <h4 className="mb-2">Smart Recommendations</h4>
              <p className="opacity-90">
                AI-powered suggestions based on patterns: "Your workout intensity is high but sleep 
                quality is low—consider an active recovery day."
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <h4 className="mb-2">Recovery Focus</h4>
              <p className="opacity-90">
                Dedicated section for tracking rest days, stretching, meditation, and stress levels—
                equal priority to workout tracking.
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
            A comprehensive approach to designing a wellness app that truly understands and supports 
            holistic health goals.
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
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                    <stage.icon className="w-8 h-8 text-emerald-600" />
                  </div>
                </div>
                <div>
                  <div className="text-sm text-emerald-600 mb-1">Stage {index + 1}</div>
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
          <h2 className="mb-12 text-center">Research & Design Process</h2>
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
                <h4>User Interviews & Research</h4>
                <p className="text-gray-600 text-sm">20 fitness enthusiasts across experience levels</p>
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
                <h4>Wireframing & Iteration</h4>
                <p className="text-gray-600 text-sm">Multiple concepts exploring information architecture</p>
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
            High-fidelity screens showcasing the holistic wellness experience with integrated tracking 
            across multiple health dimensions.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <div key={num} className="bg-gray-100 aspect-[9/16] rounded-xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758599881121-c31bde092252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=711&q=80"
                  alt={`App Screen ${num}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-8 rounded-xl">
            <h3 className="mb-4 text-center">Design Innovations</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="mb-2">Connection Visualization</h4>
                <p className="text-gray-600">
                  Created unique visual language showing how metrics influence each other—e.g., arrows 
                  connecting poor sleep to decreased workout performance.
                </p>
              </div>
              <div>
                <h4 className="mb-2">Adaptive Interface</h4>
                <p className="text-gray-600">
                  App adapts based on user's primary goal (weight loss, muscle gain, stress reduction) 
                  prioritizing relevant metrics without hiding others.
                </p>
              </div>
              <div>
                <h4 className="mb-2">Celebration Moments</h4>
                <p className="text-gray-600">
                  Designed delightful animations and rewards for streaks, milestones, and balanced 
                  wellness days to encourage consistent use.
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
              <div className="text-5xl mb-2">15K</div>
              <div className="text-gray-400">Sign-ups in first 3 months</div>
              <div className="text-sm text-green-400 mt-1">50% above target</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-2">4.8</div>
              <div className="text-gray-400">App Store rating</div>
              <div className="text-sm text-green-400 mt-1">Based on 2,300+ reviews</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-2">68%</div>
              <div className="text-gray-400">30-day retention rate</div>
              <div className="text-sm text-green-400 mt-1">2x industry average</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur p-6 rounded-xl mb-8">
            <h3 className="mb-4">User Feedback</h3>
            <div className="space-y-4">
              <p className="italic opacity-90">
                "Finally an app that gets it! Seeing how my stress affects my workouts has been 
                eye-opening. I'm training smarter, not just harder." - David, Marathon Runner
              </p>
              <p className="italic opacity-90">
                "I used to feel guilty on rest days. This app helped me understand that recovery is 
                just as important as exercise. My overall wellness score has never been better!" - Lisa, Yoga Instructor
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="mb-4">Business Impact</h3>
              <ul className="space-y-2 opacity-90">
                <li>• Secured $2M seed funding based on MVP success</li>
                <li>• Featured by Apple as "App of the Day"</li>
                <li>• 35% of users upgraded to premium within 30 days</li>
                <li>• Partnerships with 3 major fitness equipment brands</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4">Key Learnings</h3>
              <ul className="space-y-2 opacity-90">
                <li>• Users loved the holistic approach but needed clear onboarding</li>
                <li>• Recovery tracking was the most surprising success feature</li>
                <li>• Initial wellness score algorithm needed 2 iterations to feel accurate</li>
                <li>• Social features requested but intentionally delayed for MVP focus</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Next Project */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="mb-8">Explore More Projects</h3>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => onNavigate('mobile-banking')}
              className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              Next Project: Mobile Banking App →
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
