import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { ShieldCheck, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, BarChart, Bar } from 'recharts';

export default function Validation() {
  const predictionVsExperimental = Array.from({ length: 50 }, () => ({
    predicted: Math.random() * 10,
    experimental: Math.random() * 10,
  }));

  const modelMetrics = [
    { name: 'R²', value: 0.91, target: 0.90 },
    { name: 'RMSE', value: 0.34, target: 0.40 },
    { name: 'MAE', value: 0.21, target: 0.30 },
    { name: 'Accuracy', value: 0.94, target: 0.90 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Validation & Benchmarking</h1>
        <p className="text-gray-400 mt-1">Model accuracy and experimental validation</p>
      </div>

      {/* Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {modelMetrics.map((metric) => (
          <Card key={metric.name} className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">{metric.name}</span>
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-bold mb-1">{metric.value}</div>
            <div className="text-xs text-gray-400">
              Target: {metric.target} {metric.value >= metric.target && '✓'}
            </div>
          </Card>
        ))}
      </div>

      {/* Validation Charts */}
      <Card className="bg-slate-900 border-slate-800 p-6">
        <h3 className="text-lg font-semibold mb-4">Predicted vs Experimental Values</h3>
        <ResponsiveContainer width="100%" height={400}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="experimental" stroke="#94a3b8" label={{ value: 'Experimental', position: 'bottom' }} />
            <YAxis dataKey="predicted" stroke="#94a3b8" label={{ value: 'Predicted', angle: -90, position: 'insideLeft' }} />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
            <Scatter data={predictionVsExperimental} fill="#14b8a6" />
            <Line
              type="linear"
              dataKey="experimental"
              stroke="#ef4444"
              strokeDasharray="5 5"
              dot={false}
            />
          </ScatterChart>
        </ResponsiveContainer>
        <div className="mt-4 flex items-center justify-between">
          <Badge className="bg-teal-500/10 text-teal-400 border-teal-500/20">
            R² = 0.91
          </Badge>
          <span className="text-sm text-gray-400">Perfect correlation shown by dashed line</span>
        </div>
      </Card>

      {/* Benchmarking Data */}
      <Card className="bg-slate-900 border-slate-800 p-6">
        <h3 className="text-lg font-semibold mb-4">Benchmark Datasets</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Dataset</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Compounds</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">R²</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">RMSE</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-800">
                <td className="py-4 px-4">ChEMBL Solubility</td>
                <td className="py-4 px-4">12,450</td>
                <td className="py-4 px-4">0.93</td>
                <td className="py-4 px-4">0.28</td>
                <td className="py-4 px-4">
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                    Validated
                  </Badge>
                </td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-4 px-4">PubChem LogP</td>
                <td className="py-4 px-4">45,280</td>
                <td className="py-4 px-4">0.91</td>
                <td className="py-4 px-4">0.34</td>
                <td className="py-4 px-4">
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                    Validated
                  </Badge>
                </td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-4 px-4">FDA Permeability</td>
                <td className="py-4 px-4">8,920</td>
                <td className="py-4 px-4">0.89</td>
                <td className="py-4 px-4">0.41</td>
                <td className="py-4 px-4">
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                    Validated
                  </Badge>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
