import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Ruler, Square, Box, Plus, CreditCard as Edit, Trash2, Save, RotateCcw, ZoomIn, ZoomOut, Move } from 'lucide-react';

const Measurements = () => {
  const [selectedTool, setSelectedTool] = useState('distance');
  const [measurements, setMeasurements] = useState([
    { id: '1', type: 'distance', label: 'North Wall', value: 24.5, unit: 'ft', coordinates: [] },
    { id: '2', type: 'area', label: 'Living Room', value: 324, unit: 'sq ft', coordinates: [] },
    { id: '3', type: 'distance', label: 'Window Width', value: 6, unit: 'ft', coordinates: [] },
    { id: '4', type: 'area', label: 'Kitchen', value: 180, unit: 'sq ft', coordinates: [] },
    { id: '5', type: 'volume', label: 'Room Volume', value: 2916, unit: 'cu ft', coordinates: [] },
  ]);

  const tools = [
    { id: 'distance', name: 'Distance', icon: Ruler, description: 'Measure linear distances' },
    { id: 'area', name: 'Area', icon: Square, description: 'Calculate area of spaces' },
    { id: 'volume', name: 'Volume', icon: Box, description: 'Calculate room volumes' },
  ];

  const viewTools = [
    { id: 'pan', name: 'Pan', icon: Move },
    { id: 'zoom-in', name: 'Zoom In', icon: ZoomIn },
    { id: 'zoom-out', name: 'Zoom Out', icon: ZoomOut },
    { id: 'reset', name: 'Reset View', icon: RotateCcw },
  ];

  const addMeasurement = () => {
    const newMeasurement = {
      id: Date.now().toString(),
      type: selectedTool,
      label: `New ${selectedTool}`,
      value: 0,
      unit: selectedTool === 'area' ? 'sq ft' : selectedTool === 'volume' ? 'cu ft' : 'ft',
      coordinates: []
    };
    setMeasurements([...measurements, newMeasurement]);
  };

  const deleteMeasurement = (id: string) => {
    setMeasurements(measurements.filter(m => m.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'area': return Square;
      case 'volume': return Box;
      default: return Ruler;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'area': return 'text-green-600 bg-green-100';
      case 'volume': return 'text-blue-600 bg-blue-100';
      default: return 'text-amber-600 bg-amber-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Measurements</h1>
          <p className="mt-1 text-sm text-slate-500">
            Take precise measurements on your construction plans
          </p>
        </div>
        <button
          onClick={addMeasurement}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Measurement
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tools Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Measurement Tools */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <h3 className="text-lg font-medium text-slate-900 mb-4">Measurement Tools</h3>
            <div className="space-y-2">
              {tools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.id}
                    onClick={() => setSelectedTool(tool.id)}
                    className={`w-full flex items-center p-3 rounded-lg border-2 transition-all duration-200 ${
                      selectedTool === tool.id
                        ? 'border-amber-500 bg-amber-50 text-amber-700'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    <div className="text-left">
                      <div className="font-medium">{tool.name}</div>
                      <div className="text-xs text-slate-500">{tool.description}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* View Controls */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <h3 className="text-lg font-medium text-slate-900 mb-4">View Controls</h3>
            <div className="grid grid-cols-2 gap-2">
              {viewTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.id}
                    className="flex flex-col items-center p-3 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all duration-200"
                  >
                    <Icon className="h-5 w-5 mb-1" />
                    <span className="text-xs">{tool.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Measurements List */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-slate-900">Measurements</h3>
              <span className="text-sm text-slate-500">{measurements.length} items</span>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {measurements.map((measurement) => {
                const Icon = getIcon(measurement.type);
                return (
                  <div
                    key={measurement.id}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors duration-200"
                  >
                    <div className="flex items-center flex-1">
                      <div className={`p-1.5 rounded-lg ${getColor(measurement.type)} mr-3`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {measurement.label}
                        </p>
                        <p className="text-xs text-slate-500">
                          {measurement.value} {measurement.unit}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors duration-200">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteMeasurement(measurement.id)}
                        className="p-1 text-slate-400 hover:text-red-600 transition-colors duration-200"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Plan Viewer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-3"
        >
          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-medium text-slate-900">Plan Viewer</h3>
              <div className="flex items-center space-x-2">
                <div className="text-sm text-slate-500">
                  Tool: <span className="font-medium text-slate-900 capitalize">{selectedTool}</span>
                </div>
                <button className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-green-500 to-green-600 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200">
                  <Save className="mr-1.5 h-4 w-4" />
                  Save All
                </button>
              </div>
            </div>

            <div className="aspect-w-16 aspect-h-12 bg-slate-50 rounded-lg border-2 border-dashed border-slate-300 relative overflow-hidden">
              {/* Placeholder for plan viewer */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-slate-200 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Ruler className="w-12 h-12 text-slate-400" />
                  </div>
                  <h4 className="text-lg font-medium text-slate-900 mb-2">
                    Interactive Plan Viewer
                  </h4>
                  <p className="text-sm text-slate-500 mb-4">
                    Your construction plan will appear here. Click to start measuring.
                  </p>
                  <div className="text-xs text-slate-400">
                    Select a measurement tool and click on the plan to begin
                  </div>
                </div>
              </div>

              {/* Overlay for measurement visualization */}
              <div className="absolute inset-0">
                {/* Mock measurement lines and annotations */}
                <svg className="w-full h-full">
                  <defs>
                    <marker
                      id="arrowhead"
                      markerWidth="10"
                      markerHeight="7"
                      refX="9"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon
                        points="0 0, 10 3.5, 0 7"
                        fill="#f59e0b"
                      />
                    </marker>
                  </defs>
                  
                  {/* Sample measurement line */}
                  <line
                    x1="10%"
                    y1="20%"
                    x2="50%"
                    y2="20%"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                    markerStart="url(#arrowhead)"
                  />
                  
                  {/* Sample measurement label */}
                  <g>
                    <rect
                      x="25%"
                      y="15%"
                      width="60"
                      height="24"
                      fill="white"
                      stroke="#f59e0b"
                      strokeWidth="1"
                      rx="4"
                    />
                    <text
                      x="30%"
                      y="17.5%"
                      textAnchor="middle"
                      className="text-xs font-medium fill-amber-600"
                    >
                      24.5 ft
                    </text>
                  </g>

                  {/* Sample area measurement */}
                  <rect
                    x="60%"
                    y="40%"
                    width="30%"
                    height="40%"
                    fill="rgba(34, 197, 94, 0.1)"
                    stroke="#22c55e"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                  
                  <g>
                    <rect
                      x="70%"
                      y="57%"
                      width="80"
                      height="24"
                      fill="white"
                      stroke="#22c55e"
                      strokeWidth="1"
                      rx="4"
                    />
                    <text
                      x="75%"
                      y="59.5%"
                      textAnchor="middle"
                      className="text-xs font-medium fill-green-600"
                    >
                      324 sq ft
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            {/* Instructions */}
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="text-sm text-blue-800">
                <strong>How to measure:</strong>
                <ul className="mt-1 list-disc pl-5 space-y-1">
                  <li><strong>Distance:</strong> Click two points to measure linear distance</li>
                  <li><strong>Area:</strong> Click multiple points to define an area boundary</li>
                  <li><strong>Volume:</strong> Define area first, then enter height for volume calculation</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Measurements;