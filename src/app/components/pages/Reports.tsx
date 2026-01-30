import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { FileText, Download, Printer, Share2, Search, Calendar } from 'lucide-react';

export default function Reports() {
  const reports = [
    {
      id: 'RPT-2453',
      title: 'Compound Alpha-7 Full Analysis',
      date: '2026-01-25',
      type: 'Comprehensive',
      status: 'Ready',
      pages: 24,
    },
    {
      id: 'RPT-2452',
      title: 'Permeability Study - Series B',
      date: '2026-01-23',
      type: 'Permeability',
      status: 'Ready',
      pages: 18,
    },
    {
      id: 'RPT-2451',
      title: 'Property Simulation Summary',
      date: '2026-01-20',
      type: 'Properties',
      status: 'Ready',
      pages: 32,
    },
    {
      id: 'RPT-2450',
      title: 'Validation Benchmark Q1 2026',
      date: '2026-01-15',
      type: 'Validation',
      status: 'Ready',
      pages: 45,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reports & Export</h1>
          <p className="text-gray-400 mt-1">Generate and download scientific reports</p>
        </div>
        <Button className="bg-teal-500 hover:bg-teal-600">
          <FileText className="w-4 h-4 mr-2" />
          Generate New Report
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search reports..."
            className="pl-10 bg-slate-900 border-slate-700"
          />
        </div>
        <Button variant="outline" className="border-slate-700">
          <Calendar className="w-4 h-4 mr-2" />
          Filter by Date
        </Button>
      </div>

      {/* Reports List */}
      <div className="grid grid-cols-1 gap-4">
        {reports.map((report) => (
          <Card key={report.id} className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-4">
                <div className="w-12 h-16 bg-teal-500/10 rounded flex items-center justify-center">
                  <FileText className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{report.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span>{report.id}</span>
                    <span>•</span>
                    <span>{report.date}</span>
                    <span>•</span>
                    <span>{report.pages} pages</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className="border-slate-700">
                      {report.type}
                    </Badge>
                    <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                      {report.status}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="border-slate-700">
                  <Download className="w-4 h-4 mr-2" />
                  PDF
                </Button>
                <Button variant="outline" size="sm" className="border-slate-700">
                  <Download className="w-4 h-4 mr-2" />
                  CSV
                </Button>
                <Button variant="ghost" size="sm">
                  <Printer className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Report Preview */}
      <Card className="bg-slate-900 border-slate-800 p-8">
        <h3 className="text-lg font-semibold mb-6">Report Preview: Compound Alpha-7</h3>
        <div className="bg-white text-black p-8 rounded-lg max-w-3xl mx-auto">
          <div className="border-b-2 border-teal-500 pb-4 mb-6">
            <h1 className="text-3xl font-bold">PSHT-12 Scientific Report</h1>
            <p className="text-gray-600">In-Silico Lab for Advanced Drug Formulation</p>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <h2 className="text-xl font-bold mb-2">Compound Information</h2>
              <div className="grid grid-cols-2 gap-2">
                <div><strong>Compound ID:</strong> MOL-2453</div>
                <div><strong>Name:</strong> Compound Alpha-7</div>
                <div><strong>Formula:</strong> C₁₂H₁₇NO₂</div>
                <div><strong>Weight:</strong> 207.27 g/mol</div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-2">Physicochemical Properties</h2>
              <div className="space-y-1">
                <div>• Lipophilicity (LogP): 2.34 ± 0.12</div>
                <div>• pKa Value: 8.72 ± 0.15</div>
                <div>• Solubility: 0.89 mg/mL</div>
                <div>• Stability: High (96% confidence)</div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-2">Permeability Analysis</h2>
              <div className="space-y-1">
                <div>• Overall Score: 78/100</div>
                <div>• BBB Penetration: 72%</div>
                <div>• GI Absorption: 89%</div>
                <div>• Classification: High Permeability</div>
              </div>
            </div>

            <div className="text-xs text-gray-500 mt-8 pt-4 border-t">
              Generated on: January 29, 2026 | Confidence: 94% | Model Ensemble: 5 Models
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
