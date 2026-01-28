import React, { useState, useEffect } from 'react';

// --- Icons (Inline SVGs for reliability) ---
const Icons = {
  Home: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Thermometer: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4v10.54a4 4 0 1 1-7.08 0V4a3.54 3.54 0 0 1 7.08 0z"/><line x1="10.5" x2="10.5" y1="4" y2="10.5"/></svg>,
  Lightbulb: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-1 1.5-2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>,
  Lock: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  Unlock: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>,
  Activity: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Zap: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Wind: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>,
  AlertCircle: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>,
  Settings: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.39a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>,
};

// --- Mock Data & Constants ---
const ZONES = [
  { id: 1, name: 'Lobby', type: 'Common' },
  { id: 2, name: 'Conference Room A', type: 'Office' },
  { id: 3, name: 'Server Room', type: 'Critical' },
  { id: 4, name: 'Main Entrance', type: 'Entry' },
];

const LOGIC_NODES = [
  { id: 'start', label: 'Door Sensor', x: 50, y: 50, type: 'sensor' },
  { id: 'delay', label: 'Delay 15s', x: 250, y: 50, type: 'process' },
  { id: 'check', label: 'Check State', x: 450, y: 50, type: 'logic' },
  { id: 'action', label: 'HVAC OFF', x: 650, y: 50, type: 'action' },
  
  { id: 'occ_start', label: 'Motion Sensor', x: 50, y: 180, type: 'sensor' },
  { id: 'occ_check', label: 'Active?', x: 250, y: 180, type: 'logic' },
  { id: 'occ_action', label: 'Lights ON', x: 450, y: 180, type: 'action' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // System State
  const [temp, setTemp] = useState(72);
  const [setpoint, setSetpoint] = useState(70);
  const [hvacMode, setHvacMode] = useState('cool'); // cool, heat, off, eco
  const [fanStatus, setFanStatus] = useState(true);
  
  // Lighting State
  const [lights, setLights] = useState({
    1: { level: 80, on: true },
    2: { level: 0, on: false },
    3: { level: 100, on: true },
  });

  // Access State
  const [doors, setDoors] = useState({
    4: { open: false, locked: true, openTime: 0 },
  });
  
  // Simulation State
  const [motionDetected, setMotionDetected] = useState(true);
  const [systemLogs, setSystemLogs] = useState([
    { time: '10:00 AM', msg: 'System Startup', type: 'info' }
  ]);

  // Logic Visualization State
  const [activeNodes, setActiveNodes] = useState([]);

  // --- Dynamic Favicon Injection ---
  useEffect(() => {
    // This injects a favicon into the head to prevent 404 errors on deployment
    const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
    link.type = 'image/svg+xml';
    link.rel = 'shortcut icon';
    // Using the 'Activity' icon path for the favicon
    link.href = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%233b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>';
    document.getElementsByTagName('head')[0].appendChild(link);
  }, []);

  // --- Simulation Logic Loop ---
  useEffect(() => {
    const timer = setInterval(() => {
      // 1. Door Open Timer Logic
      if (doors[4].open) {
        setDoors(prev => ({
          ...prev,
          4: { ...prev[4], openTime: prev[4].openTime + 1 }
        }));
      } else {
        setDoors(prev => ({
          ...prev,
          4: { ...prev[4], openTime: 0 }
        }));
      }

      // 2. Logic: If Door Open > 15s -> HVAC Eco/Off
      if (doors[4].openTime > 15 && hvacMode !== 'eco') {
        addLog('Strategy Triggered: Door open > 15s. HVAC set to ECO.', 'warning');
        setHvacMode('eco');
        setFanStatus(false);
        setActiveNodes(['start', 'delay', 'check', 'action']);
      } else if (!doors[4].open && hvacMode === 'eco') {
        // Reset when closed
        setHvacMode('cool');
        setActiveNodes([]);
      } else if (doors[4].open) {
        // Visualizing the delay flow
        setActiveNodes(['start', 'delay']);
      } else {
        setActiveNodes([]);
      }

      // 3. Logic: Motion for Lights
      if (motionDetected) {
         // Keep lights on or turn them on if they were off due to timeout
      }

      // 4. Temp Physics Simulation
      if (hvacMode === 'cool' && temp > setpoint) setTemp(t => t - 0.1);
      if (hvacMode === 'heat' && temp < setpoint) setTemp(t => t + 0.1);
      if (hvacMode === 'off' || hvacMode === 'eco') {
        // Drift to 75
        if (temp < 75) setTemp(t => t + 0.05);
        if (temp > 75) setTemp(t => t - 0.05);
      }

    }, 1000);
    return () => clearInterval(timer);
  }, [doors, hvacMode, temp, setpoint, motionDetected]);

  const addLog = (msg, type = 'info') => {
    const time = new Date().toLocaleTimeString();
    setSystemLogs(prev => [{ time, msg, type }, ...prev].slice(0, 50));
  };

  const toggleDoor = () => {
    const isOpen = doors[4].open;
    setDoors(prev => ({
      ...prev,
      4: { ...prev[4], open: !isOpen, openTime: 0 }
    }));
    addLog(`Main Entrance ${!isOpen ? 'Opened' : 'Closed'}`, 'info');
  };

  const toggleLock = () => {
    setDoors(prev => ({
      ...prev,
      4: { ...prev[4], locked: !prev[4].locked }
    }));
    addLog(`Main Entrance ${!doors[4].locked ? 'Locked' : 'Unlocked'}`, 'secure');
  };

  const updateLight = (id, field, value) => {
    setLights(prev => ({
      ...prev,
      [id]: { ...prev[id], [field]: value }
    }));
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 bg-gray-800 border-r border-gray-700 flex flex-col justify-between transition-all duration-300">
        <div>
          <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-gray-700">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Icons.Activity />
            </div>
            <span className="hidden lg:block ml-3 font-bold text-xl tracking-tight">Nexus<span className="text-blue-500">BMS</span></span>
          </div>
          
          <nav className="mt-6 px-2 lg:px-4 space-y-2">
            {[
              { id: 'dashboard', label: 'Overview', icon: Icons.Home },
              { id: 'logic', label: 'Logic Flow', icon: Icons.Zap },
              { id: 'hvac', label: 'HVAC', icon: Icons.Thermometer },
              { id: 'lighting', label: 'Lighting', icon: Icons.Lightbulb },
              { id: 'access', label: 'Access', icon: Icons.Lock },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                  activeTab === item.id 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <item.icon />
                <span className="hidden lg:block ml-3 font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        
        <div className="p-4 border-t border-gray-700 hidden lg:block">
          <div className="bg-gray-750 rounded-lg p-3">
            <p className="text-xs text-gray-400 uppercase font-semibold">System Status</p>
            <div className="flex items-center mt-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="ml-2 text-sm text-gray-300">Online</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gray-900 relative">
        <header className="h-16 bg-gray-800 border-b border-gray-700 sticky top-0 z-10 flex items-center justify-between px-6 shadow-sm">
          <h1 className="text-xl font-semibold text-white capitalize">{activeTab} Control</h1>
          <div className="flex items-center space-x-4">
             <div className="text-right hidden md:block">
                <p className="text-sm font-medium text-white">Administrator</p>
                <p className="text-xs text-gray-400">Level 4 Access</p>
             </div>
             <div className="h-8 w-8 rounded-full bg-gray-600 border-2 border-gray-500 flex items-center justify-center text-xs font-bold">AD</div>
          </div>
        </header>

        <div className="p-6">
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Quick Stat Cards */}
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-400">Avg Temperature</p>
                    <h3 className="text-3xl font-bold text-white mt-1">{temp.toFixed(1)}°F</h3>
                  </div>
                  <div className={`p-2 rounded-lg ${hvacMode === 'eco' ? 'bg-green-900 text-green-400' : 'bg-blue-900 text-blue-400'}`}>
                    <Icons.Thermometer />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                  <span className={`font-medium ${hvacMode === 'off' ? 'text-red-400' : 'text-green-400'}`}>
                    System {hvacMode.toUpperCase()}
                  </span>
                  <span className="mx-2 text-gray-600">•</span>
                  <span className="text-gray-400">Setpoint: {setpoint}°</span>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-400">Active Lights</p>
                    <h3 className="text-3xl font-bold text-white mt-1">
                      {Object.values(lights).filter(l => l.on).length} <span className="text-lg text-gray-500 font-normal">/ {Object.keys(lights).length}</span>
                    </h3>
                  </div>
                  <div className="bg-yellow-900/40 text-yellow-400 p-2 rounded-lg">
                    <Icons.Lightbulb />
                  </div>
                </div>
                <div className="mt-4 text-sm text-gray-400">
                  Estimated Load: <span className="text-white font-medium">1.2 kW</span>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-400">Security Alert</p>
                    <h3 className="text-3xl font-bold text-white mt-1">
                      {doors[4].open ? 'Open' : 'Secure'}
                    </h3>
                  </div>
                  <div className={`p-2 rounded-lg ${doors[4].open ? 'bg-red-900 text-red-400' : 'bg-green-900 text-green-400'}`}>
                    {doors[4].open ? <Icons.Unlock /> : <Icons.Lock />}
                  </div>
                </div>
                <div className="mt-4 text-sm text-gray-400">
                  Main Entrance: <span className={doors[4].locked ? 'text-green-400' : 'text-yellow-400'}>{doors[4].locked ? 'Locked' : 'Unlocked'}</span>
                </div>
              </div>

              {/* Recent Logs */}
              <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-700">
                  <h3 className="font-semibold text-white">System Logs</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {systemLogs.map((log, i) => (
                    <div key={i} className="px-6 py-3 border-b border-gray-700/50 hover:bg-gray-750 flex items-center justify-between">
                      <div className="flex items-center">
                        <span className={`w-2 h-2 rounded-full mr-3 ${log.type === 'warning' ? 'bg-red-500' : log.type === 'secure' ? 'bg-blue-500' : 'bg-green-500'}`}></span>
                        <span className="text-gray-300 text-sm">{log.msg}</span>
                      </div>
                      <span className="text-xs text-gray-500 font-mono">{log.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'logic' && (
            <div className="h-full flex flex-col">
              <div className="mb-4 bg-blue-900/20 border border-blue-800 p-4 rounded-lg flex items-start">
                <Icons.Zap className="text-blue-400 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="text-blue-100 font-semibold">Node-RED Strategy Visualizer</h3>
                  <p className="text-sm text-blue-300">
                    Real-time visualization of the automation logic. The nodes light up when the simulation triggers the specific logic path.
                    Try opening the door in the 'Access' tab and waiting 15 seconds to see the HVAC logic fire.
                  </p>
                </div>
              </div>
              
              <div className="flex-1 bg-gray-950 rounded-xl border border-gray-800 relative overflow-hidden" style={{ minHeight: '500px' }}>
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                
                {/* SVG Lines connecting nodes */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {/* Wire 1: Start -> Delay */}
                  <line x1="180" y1="90" x2="250" y2="90" stroke={activeNodes.includes('start') ? "#3b82f6" : "#4b5563"} strokeWidth="4" />
                  {/* Wire 2: Delay -> Check */}
                  <line x1="380" y1="90" x2="450" y2="90" stroke={activeNodes.includes('delay') ? "#3b82f6" : "#4b5563"} strokeWidth="4" />
                  {/* Wire 3: Check -> Action */}
                  <line x1="580" y1="90" x2="650" y2="90" stroke={activeNodes.includes('check') ? "#ef4444" : "#4b5563"} strokeWidth="4" />
                </svg>

                {LOGIC_NODES.map(node => (
                  <div
                    key={node.id}
                    className={`absolute w-32 h-20 rounded-lg shadow-xl border-2 flex flex-col items-center justify-center transition-all duration-300 ${
                      activeNodes.includes(node.id) 
                        ? 'bg-gray-800 border-blue-500 shadow-blue-500/50 scale-105' 
                        : 'bg-gray-800 border-gray-600'
                    }`}
                    style={{ left: node.x, top: node.y }}
                  >
                     <div className={`w-full h-2 absolute top-0 left-0 ${
                        node.type === 'sensor' ? 'bg-yellow-500' :
                        node.type === 'action' ? 'bg-red-500' :
                        'bg-blue-500'
                     }`}></div>
                     <span className="font-bold text-gray-200 text-sm mt-1">{node.label}</span>
                     <span className="text-xs text-gray-500 capitalize">{node.type}</span>
                     
                     {/* Input/Output Ports */}
                     <div className="absolute -left-2 top-1/2 w-4 h-4 bg-gray-500 rounded-full border-4 border-gray-800 transform -translate-y-1/2"></div>
                     <div className="absolute -right-2 top-1/2 w-4 h-4 bg-gray-500 rounded-full border-4 border-gray-800 transform -translate-y-1/2"></div>
                  </div>
                ))}

                {/* Legend */}
                <div className="absolute bottom-4 right-4 bg-gray-900 p-4 rounded-lg border border-gray-700 shadow-xl text-xs space-y-2">
                   <div className="font-bold text-gray-400 mb-2">FLOW LEGEND</div>
                   <div className="flex items-center"><span className="w-3 h-3 bg-yellow-500 mr-2"></span> Sensor Input</div>
                   <div className="flex items-center"><span className="w-3 h-3 bg-blue-500 mr-2"></span> Logic / Delay</div>
                   <div className="flex items-center"><span className="w-3 h-3 bg-red-500 mr-2"></span> Output Action</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hvac' && (
             <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {/* Thermostat Control */}
                   <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-xl flex flex-col items-center">
                      <h2 className="text-gray-400 font-medium mb-6">Main Zone Thermostat</h2>
                      
                      {/* Circular UI */}
                      <div className="relative w-64 h-64 rounded-full border-8 border-gray-700 flex items-center justify-center shadow-inner bg-gray-850">
                         <div className="text-center">
                            <div className="text-6xl font-bold text-white">{Math.round(temp)}°</div>
                            <div className="text-gray-400 mt-2">Current</div>
                         </div>
                         {/* Status Ring */}
                         <div className={`absolute inset-0 rounded-full border-4 ${
                            hvacMode === 'cool' ? 'border-blue-500/30' : 
                            hvacMode === 'heat' ? 'border-red-500/30' : 
                            hvacMode === 'eco' ? 'border-green-500/30' : 'border-gray-600/10'
                         }`}></div>
                      </div>

                      <div className="mt-8 w-full flex justify-between items-center px-8">
                         <button onClick={() => setSetpoint(s => s - 1)} className="p-4 bg-gray-700 rounded-full hover:bg-gray-600 active:scale-95 transition-transform">-</button>
                         <div className="text-center">
                            <div className="text-sm text-gray-400">Target</div>
                            <div className="text-2xl font-bold text-white">{setpoint}°</div>
                         </div>
                         <button onClick={() => setSetpoint(s => s + 1)} className="p-4 bg-gray-700 rounded-full hover:bg-gray-600 active:scale-95 transition-transform">+</button>
                      </div>
                   </div>

                   {/* Mode Controls */}
                   <div className="space-y-6">
                      <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
                         <h3 className="text-gray-400 mb-4">Mode Selection</h3>
                         <div className="grid grid-cols-2 gap-4">
                            {['cool', 'heat', 'eco', 'off'].map(mode => (
                               <button
                                  key={mode}
                                  onClick={() => setHvacMode(mode)}
                                  className={`p-4 rounded-xl border-2 font-semibold capitalize transition-all ${
                                     hvacMode === mode 
                                     ? mode === 'cool' ? 'bg-blue-900/30 border-blue-500 text-blue-400' 
                                     : mode === 'heat' ? 'bg-red-900/30 border-red-500 text-red-400'
                                     : mode === 'eco' ? 'bg-green-900/30 border-green-500 text-green-400'
                                     : 'bg-gray-700 border-gray-500 text-gray-300'
                                     : 'border-transparent bg-gray-750 text-gray-500 hover:bg-gray-700'
                                  }`}
                               >
                                  {mode}
                               </button>
                            ))}
                         </div>
                      </div>

                      <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
                         <h3 className="text-gray-400 mb-4">Fan Status</h3>
                         <div className="flex items-center justify-between p-4 bg-gray-750 rounded-xl">
                            <div className="flex items-center">
                               <Icons.Wind className={`mr-3 ${fanStatus ? 'animate-spin text-blue-400' : 'text-gray-600'}`} />
                               <span>Blower Fan</span>
                            </div>
                            <div className={`px-3 py-1 rounded-full text-xs font-bold ${fanStatus ? 'bg-green-900 text-green-400' : 'bg-gray-600 text-gray-300'}`}>
                               {fanStatus ? 'RUNNING' : 'IDLE'}
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          )}

          {activeTab === 'lighting' && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ZONES.filter(z => [1,2,3].includes(z.id)).map(zone => {
                   const light = lights[zone.id];
                   return (
                      <div key={zone.id} className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg relative overflow-hidden group">
                         <div className={`absolute top-0 right-0 p-24 bg-gradient-to-bl from-yellow-500/10 to-transparent rounded-bl-full transition-opacity duration-500 ${light.on && light.level > 0 ? 'opacity-100' : 'opacity-0'}`}></div>
                         
                         <div className="flex justify-between items-start mb-6 relative z-10">
                            <div>
                               <h3 className="font-semibold text-lg text-white">{zone.name}</h3>
                               <p className="text-xs text-gray-500 uppercase tracking-wide">{zone.type}</p>
                            </div>
                            <button 
                               onClick={() => updateLight(zone.id, 'on', !light.on)}
                               className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${light.on ? 'bg-yellow-500' : 'bg-gray-600'}`}
                            >
                               <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform duration-300 ${light.on ? 'left-7' : 'left-1'}`}></div>
                            </button>
                         </div>

                         <div className="space-y-4 relative z-10">
                            <div className="flex justify-between text-sm">
                               <span className="text-gray-400">Brightness</span>
                               <span className="text-white font-mono">{light.on ? light.level : 0}%</span>
                            </div>
                            <input 
                               type="range" 
                               min="0" 
                               max="100" 
                               value={light.level}
                               disabled={!light.on}
                               onChange={(e) => updateLight(zone.id, 'level', parseInt(e.target.value))}
                               className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-500 disabled:opacity-50"
                            />
                         </div>
                      </div>
                   )
                })}
             </div>
          )}

          {activeTab === 'access' && (
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                   <div className="p-6 border-b border-gray-700 flex justify-between items-center">
                      <h3 className="font-semibold text-white">Entry Points</h3>
                      <span className="bg-gray-700 text-xs px-2 py-1 rounded text-gray-300">Total: 1</span>
                   </div>
                   <div className="p-6">
                      <div className="bg-gray-750 rounded-lg p-6 flex flex-col items-center text-center space-y-4 border border-gray-600">
                         <div className={`w-20 h-20 rounded-full flex items-center justify-center ${doors[4].locked ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'}`}>
                            {doors[4].locked ? <Icons.Lock size={32} /> : <Icons.Unlock size={32} />}
                         </div>
                         
                         <div>
                            <h4 className="text-xl font-bold text-white">Main Entrance</h4>
                            <p className="text-sm text-gray-400 mt-1">
                               Status: <span className={doors[4].open ? 'text-red-400 font-bold' : 'text-gray-300'}>{doors[4].open ? 'OPEN' : 'CLOSED'}</span>
                            </p>
                            {doors[4].open && (
                               <p className="text-xs text-red-500 mt-1 font-mono">
                                  Timer: {doors[4].openTime}s
                               </p>
                            )}
                         </div>

                         <div className="grid grid-cols-2 gap-4 w-full mt-4">
                            <button 
                               onClick={toggleDoor}
                               className={`py-2 px-4 rounded-lg font-medium transition-colors ${doors[4].open ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'bg-gray-600 hover:bg-gray-500 text-gray-200'}`}
                            >
                               {doors[4].open ? 'Close Door' : 'Open Door'}
                            </button>
                            <button 
                               onClick={toggleLock}
                               className={`py-2 px-4 rounded-lg font-medium border transition-colors ${doors[4].locked ? 'border-red-500 text-red-400 hover:bg-red-900/20' : 'border-green-500 text-green-400 hover:bg-green-900/20'}`}
                            >
                               {doors[4].locked ? 'Unlock' : 'Lock'}
                            </button>
                         </div>
                      </div>
                   </div>
                   <div className="px-6 py-4 bg-gray-900/50 text-xs text-gray-500 border-t border-gray-700">
                      Note: Leaving the door OPEN for more than 15 seconds triggers the HVAC 'Eco' strategy.
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="bg-blue-900/20 border border-blue-800 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-100 flex items-center">
                         <Icons.Zap className="mr-2 w-4 h-4" /> Strategy Active
                      </h4>
                      <p className="text-sm text-blue-300 mt-2">
                         The <span className="font-mono bg-blue-900 px-1 rounded">DOOR_INTERLOCK</span> flow is currently monitored by Node-RED.
                      </p>
                   </div>

                   <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                      <h3 className="font-semibold text-white mb-4">Access Logs</h3>
                      <div className="space-y-3">
                         {systemLogs.filter(l => l.type === 'secure' || l.msg.includes('Entrance')).slice(0,5).map((log, i) => (
                            <div key={i} className="flex justify-between items-center text-sm border-b border-gray-700 pb-2 last:border-0">
                               <span className="text-gray-300">{log.msg}</span>
                               <span className="text-gray-500 font-mono text-xs">{log.time}</span>
                            </div>
                         ))}
                      </div>
                   </div>
                </div>
             </div>
          )}
        </div>
      </main>
    </div>
  );
}
