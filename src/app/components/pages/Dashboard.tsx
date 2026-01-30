import { Card } from '@/app/components/ui/card';
import { Progress } from '@/app/components/ui/progress';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { 
  Activity, 
  Atom, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle,
  Clock,
  BarChart3,
  Plus
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function Dashboard() {
  const accuracyData = [
    { name: 'Week 1', accuracy: 89 },
    { name: 'Week 2', accuracy: 92 },
    { name: 'Week 3', accuracy: 94 },
    { name: 'Week 4', accuracy: 93 },
    { name: 'Week 5', accuracy: 95 },
    { name: 'Week 6', accuracy: 96 },
  ];

  const propertyDistribution = [
    { name: 'LogP', value: 28 },
    { name: 'pKa', value: 22 },
    { name: 'Solubility', value: 25 },
    { name: 'Permeability', value: 25 },
  ];

  const COLORS = ['#14b8a6', '#0ea5e9', '#10b981', '#8b5cf6'];

  const recentMolecules = [
    { id: 'MOL-2453', name: 'Compound Alpha-7', status: 'Completed', confidence: 94, time: '2 hours ago' },
    { id: 'MOL-2452', name: 'Beta Inhibitor', status: 'Processing', confidence: 87, time: '5 hours ago' },
    { id: 'MOL-2451', name: 'Gamma Complex', status: 'Completed', confidence: 91, time: '1 day ago' },
    { id: 'MOL-2450', name: 'Delta Formulation', status: 'Failed', confidence: 62, time: '1 day ago' },
  ];

  const activeSimulations = [
    { name: 'Molecular Dynamics - Compound A', progress: 76, eta: '2h 15m' },
    { name: 'Property Prediction - Series B', progress: 45, eta: '4h 30m' },
    { name: 'Permeability Analysis - Batch C', progress: 92, eta: '30m' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-400 mt-1">Overview of your computational simulations</p>
        </div>
        <Button className="bg-teal-500 hover:bg-teal-600">
          <Plus className="w-4 h-4 mr-2" />
          New Simulation
        </Button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-900 border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-teal-500/10 rounded-lg flex items-center justify-center">
              <Atom className="w-6 h-6 text-teal-400" />
            </div>
            <Badge variant="outline" className="border-teal-500/20 text-teal-400">
              +12%
            </Badge>
          </div>
          <div className="text-3xl font-bold">127</div>
          <div className="text-sm text-gray-400 mt-1">Total Molecules Analyzed</div>
        </Card>

        <Card className="bg-slate-900 border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-emerald-400" />
            </div>
            <Badge variant="outline" className="border-emerald-500/20 text-emerald-400">
              Active
            </Badge>
          </div>
          <div className="text-3xl font-bold">3</div>
          <div className="text-sm text-gray-400 mt-1">Active Simulations</div>
        </Card>

        <Card className="bg-slate-900 border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-400" />
            </div>
            <Badge variant="outline" className="border-blue-500/20 text-blue-400">
              96.2%
            </Badge>
          </div>
          <div className="text-3xl font-bold">95.8%</div>
          <div className="text-sm text-gray-400 mt-1">Average Accuracy</div>
        </Card>

        <Card className="bg-slate-900 border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-purple-400" />
            </div>
            <Badge variant="outline" className="border-purple-500/20 text-purple-400">
              High
            </Badge>
          </div>
          <div className="text-3xl font-bold">89.4%</div>
          <div className="text-sm text-gray-400 mt-1">Model Confidence</div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Property Accuracy Trend */}
        <Card className="bg-slate-900 border-slate-800 p-6">
          <h3 className="text-lg font-semibold mb-4">Property Prediction Accuracy</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={accuracyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
              />
              <Line
                type="monotone"
                dataKey="accuracy"
                stroke="#14b8a6"
                strokeWidth={2}
                dot={{ fill: '#14b8a6', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Property Distribution */}
        <Card className="bg-slate-900 border-slate-800 p-6">
          <h3 className="text-lg font-semibold mb-4">Property Analysis Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={propertyDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {propertyDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Active Simulations */}
      <Card className="bg-slate-900 border-slate-800 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Active Simulations</h3>
          <Button variant="ghost" size="sm" className="text-teal-400">
            View All
          </Button>
        </div>
        <div className="space-y-4">
          {activeSimulations.map((sim, index) => (
            <div key={index} className="p-4 bg-slate-800/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{sim.name}</span>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Clock className="w-3 h-3" />
                  {sim.eta} remaining
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Progress value={sim.progress} className="flex-1 h-2" />
                <span className="text-sm font-medium text-teal-400">{sim.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Molecules */}
      <Card className="bg-slate-900 border-slate-800 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Recent Molecules Analyzed</h3>
          <Button variant="ghost" size="sm" className="text-teal-400">
            View All
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Molecule ID</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Name</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Confidence</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentMolecules.map((mol) => (
                <tr key={mol.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 px-4 text-sm">{mol.id}</td>
                  <td className="py-4 px-4 text-sm font-medium">{mol.name}</td>
                  <td className="py-4 px-4">
                    {mol.status === 'Completed' && (
                      <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Completed
                      </Badge>
                    )}
                    {mol.status === 'Processing' && (
                      <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                        <Clock className="w-3 h-3 mr-1" />
                        Processing
                      </Badge>
                    )}
                    {mol.status === 'Failed' && (
                      <Badge className="bg-red-500/10 text-red-400 border-red-500/20">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Failed
                      </Badge>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <Progress value={mol.confidence} className="w-20 h-1.5" />
                      <span className="text-sm">{mol.confidence}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-400">{mol.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
