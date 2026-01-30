import { useState } from 'react';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Badge } from '@/app/components/ui/badge';
import { 
  Upload, 
  RotateCcw, 
  ZoomIn, 
  Download,
  Info,
  Atom
} from 'lucide-react';

// Simple SVG-based molecule visualization
function MoleculeVisualization() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full">
      {/* Background grid */}
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#334155" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="400" height="400" fill="url(#grid)" />
      
      {/* Bonds */}
      <line x1="200" y1="200" x2="280" y2="180" stroke="#94a3b8" strokeWidth="3"/>
      <line x1="200" y1="200" x2="120" y2="180" stroke="#94a3b8" strokeWidth="3"/>
      <line x1="200" y1="200" x2="220" y2="280" stroke="#94a3b8" strokeWidth="3"/>
      <line x1="200" y1="200" x2="180" y2="280" stroke="#94a3b8" strokeWidth="3"/>
      <line x1="280" y1="180" x2="320" y2="240" stroke="#94a3b8" strokeWidth="3"/>
      <line x1="120" y1="180" x2="80" y2="240" stroke="#94a3b8" strokeWidth="3"/>
      
      {/* Atoms */}
      {/* Center atom - Oxygen (red) */}
      <circle cx="200" cy="200" r="24" fill="#ef4444" stroke="#dc2626" strokeWidth="2"/>
      <text x="200" y="207" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">O</text>
      
      {/* Nitrogen (blue) */}
      <circle cx="280" cy="180" r="20" fill="#60a5fa" stroke="#3b82f6" strokeWidth="2"/>
      <text x="280" y="186" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">N</text>
      
      {/* Carbon (green) */}
      <circle cx="120" cy="180" r="20" fill="#22c55e" stroke="#16a34a" strokeWidth="2"/>
      <text x="120" y="186" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">C</text>
      
      {/* Carbon (purple) */}
      <circle cx="220" cy="280" r="20" fill="#a855f7" stroke="#9333ea" strokeWidth="2"/>
      <text x="220" y="286" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">C</text>
      
      {/* Carbon (purple) */}
      <circle cx="180" cy="280" r="20" fill="#a855f7" stroke="#9333ea" strokeWidth="2"/>
      <text x="180" y="286" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">C</text>
      
      {/* Additional atoms */}
      <circle cx="320" cy="240" r="18" fill="#f59e0b" stroke="#d97706" strokeWidth="2"/>
      <text x="320" y="246" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">H</text>
      
      <circle cx="80" cy="240" r="18" fill="#f59e0b" stroke="#d97706" strokeWidth="2"/>
      <text x="80" y="246" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">H</text>
    </svg>
  );
}

export default function MolecularModeling() {
  const [selectedFormat, setSelectedFormat] = useState('SMILES');

  const moleculeData = {
    formula: 'C₁₂H₁₇NO₂',
    weight: '207.27 g/mol',
    atoms: 32,
    bonds: 33,
    rings: 1,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Molecular Modeling</h1>
        <p className="text-gray-400 mt-1">Visualize and analyze 3D molecular structures</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main 3D Viewer */}
        <div className="lg:col-span-2 space-y-6">
          {/* 3D Visualization */}
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">3D Molecule Viewer</h3>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <RotateCcw className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <ZoomIn className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="bg-slate-950 rounded-lg border border-slate-800" style={{ height: '500px' }}>
              <MoleculeVisualization />
            </div>
            
            <div className="mt-4 flex items-center gap-4">
              <Badge className="bg-teal-500/10 text-teal-400 border-teal-500/20">
                <Atom className="w-3 h-3 mr-1" />
                Interactive View
              </Badge>
              <span className="text-sm text-gray-400">
                Use mouse to rotate, zoom, and pan the molecule
              </span>
            </div>
          </Card>

          {/* Upload / Input */}
          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-4">Load Molecule</h3>
            
            <Tabs defaultValue="smiles" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-4">
                <TabsTrigger value="smiles" onClick={() => setSelectedFormat('SMILES')}>
                  SMILES
                </TabsTrigger>
                <TabsTrigger value="sdf" onClick={() => setSelectedFormat('SDF')}>
                  SDF
                </TabsTrigger>
                <TabsTrigger value="mol" onClick={() => setSelectedFormat('MOL')}>
                  MOL
                </TabsTrigger>
              </TabsList>

              <TabsContent value="smiles" className="space-y-4">
                <div className="space-y-2">
                  <Label>SMILES String</Label>
                  <Input
                    placeholder="CC(=O)OC1=CC=CC=C1C(=O)O"
                    className="bg-slate-800/50 border-slate-700 font-mono"
                  />
                </div>
                <Button className="w-full bg-teal-500 hover:bg-teal-600">
                  Load from SMILES
                </Button>
              </TabsContent>

              <TabsContent value="sdf" className="space-y-4">
                <div className="border-2 border-dashed border-slate-700 rounded-lg p-8 text-center hover:border-teal-500/50 transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-400">
                    Click to upload or drag and drop SDF file
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="mol" className="space-y-4">
                <div className="border-2 border-dashed border-slate-700 rounded-lg p-8 text-center hover:border-teal-500/50 transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-400">
                    Click to upload or drag and drop MOL file
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </div>

        {/* Side Panel - Molecule Details */}
        <div className="space-y-6">
          {/* Structural Info */}
          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-4">Structural Information</h3>
            
            <div className="space-y-4">
              <div>
                <div className="text-sm text-gray-400 mb-1">Molecular Formula</div>
                <div className="text-lg font-mono">{moleculeData.formula}</div>
              </div>

              <div>
                <div className="text-sm text-gray-400 mb-1">Molecular Weight</div>
                <div className="text-lg">{moleculeData.weight}</div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800">
                <div>
                  <div className="text-sm text-gray-400 mb-1">Atoms</div>
                  <div className="text-2xl font-bold text-teal-400">{moleculeData.atoms}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Bonds</div>
                  <div className="text-2xl font-bold text-blue-400">{moleculeData.bonds}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Rings</div>
                  <div className="text-2xl font-bold text-emerald-400">{moleculeData.rings}</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Atom Details */}
          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-4">Atom Composition</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-red-400">O</span>
                  </div>
                  <span className="text-sm">Oxygen</span>
                </div>
                <Badge variant="outline" className="border-slate-700">2</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-blue-400">N</span>
                  </div>
                  <span className="text-sm">Nitrogen</span>
                </div>
                <Badge variant="outline" className="border-slate-700">1</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-purple-400">C</span>
                  </div>
                  <span className="text-sm">Carbon</span>
                </div>
                <Badge variant="outline" className="border-slate-700">12</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-500/20 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-gray-400">H</span>
                  </div>
                  <span className="text-sm">Hydrogen</span>
                </div>
                <Badge variant="outline" className="border-slate-700">17</Badge>
              </div>
            </div>
          </Card>

          {/* Analysis Tools */}
          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-4">Analysis Tools</h3>
            
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start border-slate-700">
                <Info className="w-4 h-4 mr-2" />
                View Bond Angles
              </Button>
              <Button variant="outline" className="w-full justify-start border-slate-700">
                <Info className="w-4 h-4 mr-2" />
                Calculate Distances
              </Button>
              <Button variant="outline" className="w-full justify-start border-slate-700">
                <Info className="w-4 h-4 mr-2" />
                Identify Functional Groups
              </Button>
              <Button className="w-full bg-teal-500 hover:bg-teal-600 mt-4">
                Run Full Analysis
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}