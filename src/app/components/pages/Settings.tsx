import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Switch } from '@/app/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Slider } from '@/app/components/ui/slider';
import { 
  User, 
  Bell, 
  Cpu, 
  Shield, 
  Database,
  Settings as SettingsIcon,
  Save
} from 'lucide-react';

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-gray-400 mt-1">Configure platform preferences and system parameters</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general">
            <SettingsIcon className="w-4 h-4 mr-2" />
            General
          </TabsTrigger>
          <TabsTrigger value="models">
            <Cpu className="w-4 h-4 mr-2" />
            Models
          </TabsTrigger>
          <TabsTrigger value="simulation">
            <Database className="w-4 h-4 mr-2" />
            Simulation
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security">
            <Shield className="w-4 h-4 mr-2" />
            Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-6">Profile Settings</h3>
            <div className="space-y-4 max-w-xl">
              <div className="space-y-2">
                <Label>Display Name</Label>
                <Input defaultValue="Dr. Jane Smith" className="bg-slate-800/50 border-slate-700" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input defaultValue="jane.smith@pharma.com" type="email" className="bg-slate-800/50 border-slate-700" />
              </div>
              <div className="space-y-2">
                <Label>Organization</Label>
                <Input defaultValue="PharmaTech Research" className="bg-slate-800/50 border-slate-700" />
              </div>
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Select defaultValue="utc">
                  <SelectTrigger className="bg-slate-800/50 border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="utc">UTC</SelectItem>
                    <SelectItem value="est">EST</SelectItem>
                    <SelectItem value="pst">PST</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-6">Display Preferences</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Dark Mode</Label>
                  <p className="text-sm text-gray-400">Use dark theme</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Compact View</Label>
                  <p className="text-sm text-gray-400">Reduce spacing in lists</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Show Advanced Metrics</Label>
                  <p className="text-sm text-gray-400">Display technical parameters</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="models" className="space-y-6">
          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-6">Model Selection</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>LogP Prediction Model</Label>
                <Select defaultValue="xgboost">
                  <SelectTrigger className="bg-slate-800/50 border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="xgboost">XGBoost Neural Network</SelectItem>
                    <SelectItem value="rf">Random Forest</SelectItem>
                    <SelectItem value="ensemble">Ensemble (5 Models)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>pKa Prediction Model</Label>
                <Select defaultValue="gradient">
                  <SelectTrigger className="bg-slate-800/50 border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gradient">Gradient Boosting</SelectItem>
                    <SelectItem value="neural">Deep Neural Network</SelectItem>
                    <SelectItem value="hybrid">Hybrid Model</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Permeability Model</Label>
                <Select defaultValue="ensemble">
                  <SelectTrigger className="bg-slate-800/50 border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ensemble">Ensemble Method</SelectItem>
                    <SelectItem value="md">Molecular Dynamics</SelectItem>
                    <SelectItem value="qsar">QSAR Model</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-6">Model Parameters</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Confidence Threshold</Label>
                  <span className="text-sm text-gray-400">85%</span>
                </div>
                <Slider defaultValue={[85]} max={100} step={1} className="w-full" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Ensemble Voting Weight</Label>
                  <span className="text-sm text-gray-400">0.7</span>
                </div>
                <Slider defaultValue={[70]} max={100} step={5} className="w-full" />
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="simulation" className="space-y-6">
          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-6">Simulation Parameters</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Molecular Dynamics Time</Label>
                <Select defaultValue="100">
                  <SelectTrigger className="bg-slate-800/50 border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="50">50 ns</SelectItem>
                    <SelectItem value="100">100 ns</SelectItem>
                    <SelectItem value="200">200 ns</SelectItem>
                    <SelectItem value="500">500 ns</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Force Field</Label>
                <Select defaultValue="amber">
                  <SelectTrigger className="bg-slate-800/50 border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="amber">AMBER ff14SB</SelectItem>
                    <SelectItem value="charmm">CHARMM36</SelectItem>
                    <SelectItem value="opls">OPLS-AA</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Temperature (K)</Label>
                <Input defaultValue="300" type="number" className="bg-slate-800/50 border-slate-700" />
              </div>

              <div className="space-y-2">
                <Label>Pressure (bar)</Label>
                <Input defaultValue="1.0" type="number" step="0.1" className="bg-slate-800/50 border-slate-700" />
              </div>
            </div>
          </Card>

          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-6">Performance Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Use GPU Acceleration</Label>
                  <p className="text-sm text-gray-400">Enable CUDA for faster simulations</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Parallel Processing</Label>
                  <p className="text-sm text-gray-400">Utilize multiple CPU cores</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="space-y-2">
                <Label>Max Concurrent Simulations</Label>
                <Select defaultValue="3">
                  <SelectTrigger className="bg-slate-800/50 border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="10">10</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-6">Email Notifications</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Simulation Complete</Label>
                  <p className="text-sm text-gray-400">When simulations finish</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>High Confidence Results</Label>
                  <p className="text-sm text-gray-400">When confidence exceeds 95%</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Error Alerts</Label>
                  <p className="text-sm text-gray-400">When simulations fail</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Weekly Reports</Label>
                  <p className="text-sm text-gray-400">Summary of activity</p>
                </div>
                <Switch />
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-6">Security Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Two-Factor Authentication</Label>
                  <p className="text-sm text-gray-400">Add extra security layer</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Session Timeout</Label>
                  <p className="text-sm text-gray-400">Auto-logout after inactivity</p>
                </div>
                <Select defaultValue="30">
                  <SelectTrigger className="w-32 bg-slate-800/50 border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 min</SelectItem>
                    <SelectItem value="30">30 min</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Data Encryption</Label>
                  <p className="text-sm text-gray-400">Encrypt all stored data</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </Card>

          <Card className="bg-slate-900 border-slate-800 p-6">
            <h3 className="text-lg font-semibold mb-6">API Access</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>API Key</Label>
                <Input 
                  value="psht12_*********************************" 
                  type="password"
                  className="bg-slate-800/50 border-slate-700 font-mono"
                  readOnly
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="border-slate-700">
                  Regenerate Key
                </Button>
                <Button variant="outline" className="border-slate-700">
                  View Documentation
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <div className="flex items-center justify-end gap-4">
        <Button variant="outline" className="border-slate-700">
          Reset to Defaults
        </Button>
        <Button className="bg-teal-500 hover:bg-teal-600">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}
