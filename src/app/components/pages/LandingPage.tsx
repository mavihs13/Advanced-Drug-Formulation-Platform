import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Atom, 
  BarChart3, 
  Clock, 
  DollarSign, 
  Shield, 
  Zap,
  ChevronRight,
  Microscope,
  FlaskConical,
  Cpu
} from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-lg fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
              <Atom className="w-6 h-6" />
            </div>
            <span className="text-xl font-semibold">PSHT-12</span>
          </div>
          <nav className="flex items-center gap-8">
            <a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a>
            <a href="#technology" className="text-gray-400 hover:text-white transition-colors">Technology</a>
            <a href="#benefits" className="text-gray-400 hover:text-white transition-colors">Benefits</a>
            <Link to="/login">
              <Button variant="outline" className="border-teal-500 text-teal-500 hover:bg-teal-500 hover:text-white">
                Sign In
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-block px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full mb-6">
              <span className="text-teal-400 text-sm">In-Silico Drug Formulation Platform</span>
            </div>
            
            <h1 className="text-6xl font-bold mb-6 leading-tight">
              Computational Simulation of<br />
              <span className="text-teal-400">Physicochemical Properties</span><br />
              for Drug Formulation
            </h1>
            
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
              Revolutionary platform combining Machine Learning and Molecular Dynamics to simulate 
              drug molecule properties before physical synthesis. Accelerate drug discovery with 
              unprecedented accuracy.
            </p>
            
            <div className="flex items-center gap-4 justify-center">
              <Link to="/login">
                <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-6 text-lg">
                  Start Simulation
                  <ChevronRight className="ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-slate-700 text-white hover:bg-slate-800 px-8 py-6 text-lg">
                Explore Platform
              </Button>
            </div>
          </motion.div>

          {/* Animated molecular background */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute top-32 left-1/2 -translate-x-1/2 w-[800px] h-[800px] pointer-events-none"
          >
            <div className="w-full h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">The Challenge</h2>
          <p className="text-xl text-gray-400 text-center max-w-3xl mx-auto mb-12">
            Traditional drug development is expensive, time-consuming, and resource-intensive
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800/50 border-slate-700 p-8">
              <Clock className="w-12 h-12 text-red-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Slow Development</h3>
              <p className="text-gray-400">
                Experimental testing of drug molecules takes months or years, delaying time-to-market
              </p>
            </Card>
            
            <Card className="bg-slate-800/50 border-slate-700 p-8">
              <DollarSign className="w-12 h-12 text-red-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">High Costs</h3>
              <p className="text-gray-400">
                Laboratory equipment, materials, and expert time drive costs into millions per compound
              </p>
            </Card>
            
            <Card className="bg-slate-800/50 border-slate-700 p-8">
              <FlaskConical className="w-12 h-12 text-red-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Limited Accuracy</h3>
              <p className="text-gray-400">
                Manual testing introduces variability and doesn't predict all physicochemical properties
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">
            <span className="text-teal-400">In-Silico Solution</span>
          </h2>
          <p className="text-xl text-gray-400 text-center max-w-3xl mx-auto mb-12">
            PSHT-12 leverages advanced computational methods to predict drug properties before synthesis
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gradient-to-br from-teal-500/10 to-emerald-500/10 border-teal-500/20 p-8">
              <Cpu className="w-12 h-12 text-teal-400 mb-4" />
              <h3 className="text-2xl font-semibold mb-4">Machine Learning Models</h3>
              <p className="text-gray-300 mb-4">
                State-of-the-art neural networks trained on millions of molecular structures to predict:
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-teal-400 rounded-full" />
                  Lipophilicity (LogP) and solubility
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-teal-400 rounded-full" />
                  pKa values and ionization states
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-teal-400 rounded-full" />
                  Molecular stability and reactivity
                </li>
              </ul>
            </Card>
            
            <Card className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border-blue-500/20 p-8">
              <Microscope className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-2xl font-semibold mb-4">Molecular Dynamics</h3>
              <p className="text-gray-300 mb-4">
                High-fidelity physics simulations that model atomic interactions to determine:
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  Membrane permeability and crossing
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  Protein-ligand binding affinity
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                  Conformational dynamics
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Platform Benefits</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-teal-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-10 h-10 text-teal-400" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">10x Faster</h3>
              <p className="text-gray-400">
                Reduce drug development cycles from months to days
              </p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-10 h-10 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">95% Accuracy</h3>
              <p className="text-gray-400">
                ML models validated against experimental data with exceptional precision
              </p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-blue-400" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">70% Cost Reduction</h3>
              <p className="text-gray-400">
                Eliminate expensive lab tests and material waste
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section id="technology" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Technology Stack</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {['Neural Networks', 'Molecular Dynamics', 'Quantum Chemistry', 'Deep Learning', 
              'Cloud Computing', 'High-Performance GPU', 'ADMET Prediction', 'Structural Biology'].map((tech) => (
              <Card key={tech} className="bg-slate-800/30 border-slate-700 p-6 text-center hover:border-teal-500/50 transition-colors">
                <p className="font-semibold text-gray-300">{tech}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 border-t border-teal-500/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Drug Development?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join leading pharmaceutical companies using PSHT-12 for computational drug formulation
          </p>
          <Link to="/login">
            <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-white px-10 py-6 text-lg">
              Get Started Today
              <ChevronRight className="ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                  <Atom className="w-5 h-5" />
                </div>
                <span className="text-lg font-semibold">PSHT-12</span>
              </div>
              <p className="text-gray-400 text-sm">
                Advanced computational platform for drug formulation
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Molecular Modeling</li>
                <li>Property Simulation</li>
                <li>Permeability Prediction</li>
                <li>Validation Tools</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Documentation</li>
                <li>API Reference</li>
                <li>Research Papers</li>
                <li>Support</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>About Us</li>
                <li>Careers</li>
                <li>Contact</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-gray-400">
            © 2026 PSHT-12. All rights reserved. In-Silico Lab for Advanced Drug Formulation.
          </div>
        </div>
      </footer>
    </div>
  );
}
