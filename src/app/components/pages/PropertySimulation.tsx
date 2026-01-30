import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Progress } from '@/app/components/ui/progress';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { 
  FlaskConical, 
  TrendingUp, 
  Droplet, 
  Zap,
  Activity,
  AlertCircle,
  CheckCircle,
  Sparkles
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export default function PropertySimulation() {
  const solubilityData = [
    { pH: 1, value: 0.05 },
    { pH: 3, value: 0.12 },
    { pH: 5, value: 0.34 },
    { pH: 7, value: 0.89 },
    { pH: 9, value: 1.23 },
    { pH: 11, value: 0.67 },
  ];

  const propertiesRadar = [
    { property: 'Lipophilicity', value: 85, fullMark: 100 },
    { property: 'Solubility', value: 72, fullMark: 100 },
    { property: 'Stability', value: 91, fullMark: 100 },
    { property: 'Bioavailability', value: 78, fullMark: 100 },
    { property: 'Toxicity', value: 15, fullMark: 100 },
  ];

  const properties = [
    {
      name: 'Lipophilicity (LogP)',
      value: '2.34',
      confidence: 94,
      model: 'Neural Network',
      status: 'complete',
      icon: Droplet,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
    },
    {
      name: 'pKa Value',
      value: '8.72',
      confidence: 91,
      model: 'Gradient Boosting',
      status: 'complete',
      icon: Activity,
      color: 'text-teal-400',
      bgColor: 'bg-teal-500/10',
    },
    {
      name: 'Aqueous Solubility',
      value: '0.89 mg/mL',
      confidence: 87,
      model: 'Random Forest',
      status: 'complete',
      icon: FlaskConical,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
    },
    {
      name: 'Molecular Stability',
      value: 'High',
      confidence: 96,
      model: 'Molecular Dynamics',
      status: 'complete',
      icon: Zap,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Property Simulation</h1>
          <p className="text-gray-400 mt-1">AI-powered physicochemical property prediction</p>
        </div>
        <Button className="bg-teal-500 hover:bg-teal-600">
          <Sparkles className="w-4 h-4 mr-2" />
          Run New Simulation
        </Button>
      </div>

      {/* Property Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {properties.map((property, index) => {
          const Icon = property.icon;
          return (
            <Card key={index} className="bg-slate-900 border-slate-800 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 ${property.bgColor} rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${property.color}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold">{property.name}</h3>
                    <p className="text-xs text-gray-400">Model: {property.model}</p>
                  </div>
                </div>
                <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Complete
                </Badge>
              </div>

              <div className="mb-4">
                <div className="text-3xl font-bold mb-1">{property.value}</div>
                <div className="text-sm text-gray-400">Predicted Value</div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Model Confidence</span>
                  <span className="font-medium">{property.confidence}%</span>
                </div>
                <Progress value={property.confidence} className="h-2" />
              </div>

              <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between">
                <Button variant="ghost" size="sm" className="text-teal-400">
                  View Details
                </Button>
                <Button variant="ghost" size="sm">
                  Export Data
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Solubility vs pH */}
        <Card className="bg-slate-900 border-slate-800 p-6">
          <h3 className="text-lg font-semibold mb-4">Solubility vs pH Profile</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={solubilityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="pH" stroke="#94a3b8" label={{ value: 'pH', position: 'insideBottom', offset: -5 }} />
              <YAxis stroke="#94a3b8" label={{ value: 'Solubility (mg/mL)', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#14b8a6"
                strokeWidth={3}
                dot={{ fill: '#14b8a6', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-gray-400">Optimal pH Range: 7.0 - 9.0</span>
            <Badge className="bg-teal-500/10 text-teal-400 border-teal-500/20">
              ML Prediction
            </Badge>
          </div>
        </Card>

        {/* Properties Radar */}
        <Card className="bg-slate-900 border-slate-800 p-6">
          <h3 className="text-lg font-semibold mb-4">Comprehensive Property Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={propertiesRadar}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="property" stroke="#94a3b8" />
              <PolarRadiusAxis stroke="#94a3b8" />
              <Radar
                name="Properties"
                dataKey="value"
                stroke="#14b8a6"
                fill="#14b8a6"
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>
          <div className="mt-4 text-sm text-gray-400 text-center">
            Normalized scores across multiple physicochemical properties
          </div>
        </Card>
      </div>

      {/* Detailed Analysis Tabs */}
      <Card className="bg-slate-900 border-slate-800 p-6">
        <h3 className="text-lg font-semibold mb-4">Detailed Property Analysis</h3>
        
        <Tabs defaultValue="logp" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="logp">Lipophilicity</TabsTrigger>
            <TabsTrigger value="pka">pKa</TabsTrigger>
            <TabsTrigger value="solubility">Solubility</TabsTrigger>
            <TabsTrigger value="stability">Stability</TabsTrigger>
          </TabsList>

          <TabsContent value="logp" className="space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Calculated Parameters</h4>
                <div className="space-y-3">
                  <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg">
                    <span className="text-gray-400">LogP (octanol/water)</span>
                    <span className="font-medium">2.34</span>
                  </div>
                  <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg">
                    <span className="text-gray-400">LogD at pH 7.4</span>
                    <span className="font-medium">1.87</span>
                  </div>
                  <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg">
                    <span className="text-gray-400">Distribution Coefficient</span>
                    <span className="font-medium">0.94</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Prediction Details</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Model Used</div>
                    <div className="font-medium">Deep Neural Network (XGBoost)</div>
                  </div>
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Training Dataset</div>
                    <div className="font-medium">ChEMBL + PubChem (2.4M compounds)</div>
                  </div>
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Confidence Interval</div>
                    <div className="font-medium">±0.12 log units (95% CI)</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5" />
              <div>
                <div className="font-medium text-blue-400 mb-1">Clinical Relevance</div>
                <p className="text-sm text-gray-300">
                  LogP value of 2.34 indicates good membrane permeability and oral bioavailability. 
                  Falls within optimal range for CNS penetration (1.5-3.0).
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="pka" className="space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Calculated Parameters</h4>
                <div className="space-y-3">
                  <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg">
                    <span className="text-gray-400">pKa (acidic)</span>
                    <span className="font-medium">4.21</span>
                  </div>
                  <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg">
                    <span className="text-gray-400">pKa (basic)</span>
                    <span className="font-medium">8.72</span>
                  </div>
                  <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg">
                    <span className="text-gray-400">Ionization at pH 7.4</span>
                    <span className="font-medium">34.5%</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Prediction Details</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Model Used</div>
                    <div className="font-medium">Gradient Boosting Regressor</div>
                  </div>
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Feature Set</div>
                    <div className="font-medium">1024 Morgan Fingerprints</div>
                  </div>
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Validation R²</div>
                    <div className="font-medium">0.91</div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="solubility" className="space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Calculated Parameters</h4>
                <div className="space-y-3">
                  <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg">
                    <span className="text-gray-400">Aqueous Solubility</span>
                    <span className="font-medium">0.89 mg/mL</span>
                  </div>
                  <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg">
                    <span className="text-gray-400">LogS</span>
                    <span className="font-medium">-3.41</span>
                  </div>
                  <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg">
                    <span className="text-gray-400">Solubility Class</span>
                    <span className="font-medium">Moderately Soluble</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Influencing Factors</h4>
                <div className="space-y-2">
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Hydrogen Bonding</span>
                      <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                        Positive
                      </Badge>
                    </div>
                    <Progress value={72} className="h-1.5" />
                  </div>
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Molecular Size</span>
                      <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">
                        Neutral
                      </Badge>
                    </div>
                    <Progress value={56} className="h-1.5" />
                  </div>
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Aromatic Character</span>
                      <Badge className="bg-red-500/10 text-red-400 border-red-500/20">
                        Negative
                      </Badge>
                    </div>
                    <Progress value={34} className="h-1.5" />
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="stability" className="space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Stability Assessment</h4>
                <div className="space-y-3">
                  <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg">
                    <span className="text-gray-400">Chemical Stability</span>
                    <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                      High
                    </Badge>
                  </div>
                  <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg">
                    <span className="text-gray-400">Metabolic Stability</span>
                    <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                      High
                    </Badge>
                  </div>
                  <div className="flex justify-between p-3 bg-slate-800/50 rounded-lg">
                    <span className="text-gray-400">Photostability</span>
                    <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">
                      Medium
                    </Badge>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Simulation Details</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">MD Simulation Time</div>
                    <div className="font-medium">100 ns</div>
                  </div>
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Force Field</div>
                    <div className="font-medium">AMBER ff14SB</div>
                  </div>
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">RMSD Deviation</div>
                    <div className="font-medium">0.23 Å</div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
