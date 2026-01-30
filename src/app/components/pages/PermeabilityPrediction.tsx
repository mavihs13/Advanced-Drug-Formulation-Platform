import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Progress } from '@/app/components/ui/progress';
import { Badge } from '@/app/components/ui/badge';
import { 
  Activity, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  ChevronRight
} from 'lucide-react';

export default function PermeabilityPrediction() {
  const permeabilityScore = 78;
  const classification = 'High Permeability';

  const barriers = [
    { name: 'Blood-Brain Barrier (BBB)', score: 72, status: 'positive', recommendation: 'Good CNS penetration expected' },
    { name: 'Gastrointestinal (GI) Absorption', score: 89, status: 'positive', recommendation: 'Excellent oral bioavailability' },
    { name: 'P-glycoprotein Substrate', score: 34, status: 'neutral', recommendation: 'Low efflux risk' },
    { name: 'Caco-2 Permeability', score: 85, status: 'positive', recommendation: 'High intestinal absorption' },
  ];

  const molecularComparison = [
    { name: 'Compound A', permeability: 78, class: 'High', color: '#10b981' },
    { name: 'Compound B', permeability: 45, class: 'Medium', color: '#f59e0b' },
    { name: 'Compound C', permeability: 23, class: 'Low', color: '#ef4444' },
    { name: 'Reference', permeability: 65, class: 'High', color: '#6366f1' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Permeability Prediction</h1>
        <p className="text-gray-400 mt-1">Membrane crossing probability and bioavailability assessment</p>
      </div>

      {/* Main Score Card */}
      <Card className="bg-gradient-to-br from-teal-500/10 to-emerald-500/10 border-teal-500/20 p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-16 h-16 bg-teal-500/20 rounded-full flex items-center justify-center">
                <Activity className="w-8 h-8 text-teal-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Permeability Score</h3>
                <p className="text-gray-400">Comprehensive membrane crossing assessment</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-end gap-4 mb-3">
                <div className="text-6xl font-bold text-teal-400">{permeabilityScore}</div>
                <div className="text-3xl text-gray-400 mb-2">/100</div>
              </div>
              <Progress value={permeabilityScore} className="h-4 mb-2" />
              <Badge className="bg-teal-500/10 text-teal-400 border-teal-500/20 text-lg px-4 py-2">
                {classification}
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg">
                <span className="text-gray-300">Prediction Confidence</span>
                <span className="font-semibold text-white">94%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg">
                <span className="text-gray-300">Model Ensemble</span>
                <span className="font-semibold text-white">5 Models</span>
              </div>
            </div>
          </div>

          {/* Heatmap Visualization */}
          <div>
            <h4 className="font-semibold mb-4">Permeability Heatmap</h4>
            <div className="bg-slate-900/50 rounded-lg p-6">
              <div className="grid grid-cols-5 gap-2">
                {Array.from({ length: 25 }).map((_, i) => {
                  const intensity = Math.random();
                  const getColor = (val: number) => {
                    if (val > 0.7) return 'bg-teal-500';
                    if (val > 0.4) return 'bg-emerald-500';
                    if (val > 0.2) return 'bg-yellow-500';
                    return 'bg-red-500';
                  };
                  return (
                    <div
                      key={i}
                      className={`aspect-square rounded ${getColor(intensity)} opacity-${Math.floor(intensity * 100)}`}
                    />
                  );
                })}
              </div>
              <div className="flex items-center justify-between mt-4 text-xs text-gray-400">
                <span>Low</span>
                <span className="font-medium text-white">Membrane Penetration Map</span>
                <span>High</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Barrier Analysis */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Barrier-Specific Analysis</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {barriers.map((barrier, index) => (
            <Card key={index} className="bg-slate-900 border-slate-800 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{barrier.name}</h3>
                  <p className="text-sm text-gray-400">{barrier.recommendation}</p>
                </div>
                {barrier.status === 'positive' && (
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                )}
                {barrier.status === 'neutral' && (
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Permeability Score</span>
                  <span className="font-medium">{barrier.score}/100</span>
                </div>
                <Progress value={barrier.score} className="h-2" />
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Confidence: 92%</span>
                  <Button variant="link" size="sm" className="text-teal-400 h-auto p-0">
                    Details <ChevronRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Comparison View */}
      <Card className="bg-slate-900 border-slate-800 p-6">
        <h3 className="text-lg font-semibold mb-6">Comparative Analysis</h3>
        <div className="space-y-4">
          {molecularComparison.map((mol, index) => (
            <div key={index} className="p-4 bg-slate-800/50 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-medium">{mol.name}</div>
                  <div className="text-sm text-gray-400">Classification: {mol.class}</div>
                </div>
                <Badge
                  variant="outline"
                  className={`border-opacity-20`}
                  style={{ color: mol.color, borderColor: mol.color }}
                >
                  {mol.permeability}
                </Badge>
              </div>
              <div className="flex items-center gap-3">
                <Progress value={mol.permeability} className="flex-1 h-2" />
                <span className="text-sm font-medium min-w-[3rem] text-right">{mol.permeability}%</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Risk Assessment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-emerald-500/10 border-emerald-500/20 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="font-semibold">Low Risk</h3>
          </div>
          <p className="text-sm text-gray-300 mb-3">
            Excellent membrane permeability across all major barriers. High likelihood of effective drug delivery.
          </p>
          <div className="text-xs text-gray-400">
            Confidence Level: 94%
          </div>
        </Card>

        <Card className="bg-blue-500/10 border-blue-500/20 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="font-semibold">High Bioavailability</h3>
          </div>
          <p className="text-sm text-gray-300 mb-3">
            Strong intestinal absorption predicted with minimal efflux potential. Suitable for oral administration.
          </p>
          <div className="text-xs text-gray-400">
            Oral BA: 89%
          </div>
        </Card>

        <Card className="bg-purple-500/10 border-purple-500/20 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
              <Activity className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="font-semibold">CNS Active</h3>
          </div>
          <p className="text-sm text-gray-300 mb-3">
            Good blood-brain barrier penetration. Appropriate for central nervous system targeting applications.
          </p>
          <div className="text-xs text-gray-400">
            BBB Score: 72%
          </div>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        <Button className="bg-teal-500 hover:bg-teal-600">
          Export Full Report
        </Button>
        <Button variant="outline" className="border-slate-700">
          Compare with Database
        </Button>
        <Button variant="outline" className="border-slate-700">
          Run Additional Simulations
        </Button>
      </div>
    </div>
  );
}
