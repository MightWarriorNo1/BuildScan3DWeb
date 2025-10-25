import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  RotateCw, 
  ZoomIn, 
  ZoomOut, 
  Move, 
  Eye, 
  EyeOff, 
  Settings,
  Layers,
  Home,
  Lightbulb,
  Palette
} from 'lucide-react';

const Viewer3D = () => {
  const [viewMode, setViewMode] = useState('perspective');
  const [activeControl, setActiveControl] = useState('');
  const [zoomLevel, setZoomLevel] = useState(100);
  const [showSettings, setShowSettings] = useState(false);
  const [lightingEnabled, setLightingEnabled] = useState(true);
  const [materialsVisible, setMaterialsVisible] = useState(true);
  const [layers, setLayers] = useState({
    walls: true,
    floors: true,
    roofs: true,
    windows: true,
    doors: true,
    furniture: false,
    electrical: false,
    plumbing: false
  });

  const controls = [
    { id: 'rotate', name: 'Rotate', icon: RotateCw, action: () => handleControlAction('rotate') },
    { id: 'zoom-in', name: 'Zoom In', icon: ZoomIn, action: () => handleZoom('in') },
    { id: 'zoom-out', name: 'Zoom Out', icon: ZoomOut, action: () => handleZoom('out') },
    { id: 'pan', name: 'Pan', icon: Move, action: () => handleControlAction('pan') },
  ];

  const viewModes = [
    { id: 'perspective', name: 'Perspective' },
    { id: 'orthographic', name: 'Orthographic' },
    { id: 'wireframe', name: 'Wireframe' },
    { id: 'rendered', name: 'Rendered' },
  ];

  const handleControlAction = (controlType: string) => {
    setActiveControl(activeControl === controlType ? '' : controlType);
  };

  const handleZoom = (direction: 'in' | 'out') => {
    setZoomLevel(prev => {
      const newLevel = direction === 'in' ? prev + 10 : prev - 10;
      return Math.max(10, Math.min(500, newLevel));
    });
  };

  const resetView = () => {
    setZoomLevel(100);
    setActiveControl('');
  };

  const toggleLighting = () => {
    setLightingEnabled(!lightingEnabled);
  };

  const toggleMaterials = () => {
    setMaterialsVisible(!materialsVisible);
  };
  const toggleLayer = (layerName: string) => {
    setLayers(prev => ({
      ...prev,
      [layerName]: !prev[layerName]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">3D Visualization</h1>
          <p className="mt-1 text-sm text-slate-500">
            Interactive 3D model viewer for your construction plans
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          >
            {viewModes.map(mode => (
              <option key={mode.id} value={mode.id}>{mode.name}</option>
            ))}
          </select>
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 ${
              showSettings 
                ? 'bg-gradient-to-r from-orange-600 to-red-600' 
                : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600'
            }`}
          >
            <Settings className="mr-2 h-4 w-4" />
            {showSettings ? 'Close Settings' : 'Settings'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Controls Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* View Controls */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <h3 className="text-lg font-medium text-slate-900 mb-4 flex items-center">
              <RotateCw className="mr-2 h-5 w-5" />
              Controls
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {controls.map((control) => {
                const Icon = control.icon;
                return (
                  <button
                    key={control.id}
                    onClick={control.action}
                    className={`flex flex-col items-center p-3 rounded-lg border transition-all duration-200 ${
                      activeControl === control.id
                        ? 'border-amber-500 bg-amber-50 text-amber-700'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="h-5 w-5 mb-1" />
                    <span className="text-xs">{control.name}</span>
                  </button>
                );
              })}
            </div>
            
            {/* Zoom Level Display */}
            <div className="mt-4 p-3 bg-slate-50 rounded-lg">
              <div className="text-sm font-medium text-slate-700 mb-2">Zoom Level</div>
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-slate-200 rounded-full h-2">
                  <div
                    className="h-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (zoomLevel / 200) * 100)}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-600">{zoomLevel}%</span>
              </div>
            </div>
          </div>

          {/* Layer Controls */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <h3 className="text-lg font-medium text-slate-900 mb-4 flex items-center">
              <Layers className="mr-2 h-5 w-5" />
              Layers
            </h3>
            <div className="space-y-3">
              {Object.entries(layers).map(([layerName, isVisible]) => (
                <div key={layerName} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-sm mr-3 ${
                      layerName === 'walls' ? 'bg-slate-500' :
                      layerName === 'floors' ? 'bg-amber-500' :
                      layerName === 'roofs' ? 'bg-red-500' :
                      layerName === 'windows' ? 'bg-blue-500' :
                      layerName === 'doors' ? 'bg-green-500' :
                      layerName === 'furniture' ? 'bg-purple-500' :
                      layerName === 'electrical' ? 'bg-yellow-500' :
                      'bg-cyan-500'
                    }`} />
                    <span className="text-sm font-medium text-slate-900 capitalize">
                      {layerName}
                    </span>
                  </div>
                  <button
                    onClick={() => toggleLayer(layerName)}
                    className={`p-1 rounded transition-colors duration-200 ${
                      isVisible
                        ? 'text-slate-600 hover:text-slate-800'
                        : 'text-slate-300 hover:text-slate-500'
                    }`}
                  >
                    {isVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <h3 className="text-lg font-medium text-slate-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button 
                onClick={resetView}
                className="w-full flex items-center p-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors duration-200"
              >
                <Home className="mr-2 h-4 w-4" />
                Reset View
              </button>
              <button 
                onClick={toggleLighting}
                className={`w-full flex items-center p-2 text-sm rounded-lg transition-colors duration-200 ${
                  lightingEnabled
                    ? 'text-amber-700 bg-amber-50 hover:bg-amber-100'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Lightbulb className="mr-2 h-4 w-4" />
                {lightingEnabled ? 'Lighting On' : 'Lighting Off'}
              </button>
              <button 
                onClick={toggleMaterials}
                className={`w-full flex items-center p-2 text-sm rounded-lg transition-colors duration-200 ${
                  materialsVisible
                    ? 'text-purple-700 bg-purple-50 hover:bg-purple-100'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Palette className="mr-2 h-4 w-4" />
                {materialsVisible ? 'Materials On' : 'Materials Off'}
              </button>
            </div>
          </div>

          {/* Settings Panel */}
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
            >
              <h3 className="text-lg font-medium text-slate-900 mb-4">3D Viewer Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Render Quality
                  </label>
                  <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high" selected>High</option>
                    <option value="ultra">Ultra</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Background Color
                  </label>
                  <div className="flex space-x-2">
                    <button className="w-8 h-8 rounded-full bg-slate-100 border-2 border-slate-300 hover:border-slate-400"></button>
                    <button className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-300 hover:border-slate-400"></button>
                    <button className="w-8 h-8 rounded-full bg-blue-100 border-2 border-slate-300 hover:border-slate-400"></button>
                    <button className="w-8 h-8 rounded-full bg-green-100 border-2 border-slate-300 hover:border-slate-400"></button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">Show Grid</span>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out translate-x-1"></span>
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">Auto Rotate</span>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out translate-x-1"></span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* 3D Viewer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-4"
        >
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-slate-900">3D Model Viewer</h3>
                <div className="flex items-center space-x-2 text-sm text-slate-500">
                  <span>View: {viewMode} | Zoom: {zoomLevel}%</span>
                  <span className="text-slate-300">•</span>
                  <span>{Object.values(layers).filter(Boolean).length}/{Object.keys(layers).length} layers visible</span>
                  {activeControl && (
                    <>
                      <span className="text-slate-300">•</span>
                      <span className="text-amber-600 font-medium">Active: {activeControl}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="relative" style={{ height: '600px' }}>
              {/* 3D Viewer Container */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                {/* Placeholder 3D Scene */}
                <div className="text-center">
                  <div className="relative mb-8">
                    {/* Isometric building representation */}
                    <div className="relative mx-auto" style={{ width: '200px', height: '200px' }}>
                      {/* Base */}
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-4 bg-slate-400 rounded-lg" 
                           style={{ transform: 'translateX(-50%) rotateX(60deg)' }}>
                      </div>
                      
                      {/* Walls */}
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-24 bg-slate-300 border-2 border-slate-400 rounded-t-lg">
                        {/* Windows */}
                        <div className="absolute top-2 left-2 w-6 h-8 bg-blue-200 border border-blue-400 rounded-sm"></div>
                        <div className="absolute top-2 right-2 w-6 h-8 bg-blue-200 border border-blue-400 rounded-sm"></div>
                        
                        {/* Door */}
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-16 bg-green-200 border border-green-400 rounded-t-lg"></div>
                      </div>
                      
                      {/* Roof */}
                      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-36 h-6 bg-red-400 border-2 border-red-500 rounded"
                           style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}>
                      </div>
                    </div>
                  </div>
                  
                  <h4 className="text-xl font-medium text-slate-700 mb-2">
                    Interactive 3D Model
                  </h4>
                  <p className="text-slate-500 mb-6 max-w-md mx-auto">
                    {activeControl 
                      ? `${activeControl.charAt(0).toUpperCase() + activeControl.slice(1)} mode active. Click and drag to ${activeControl}.`
                      : 'Your construction plans are rendered as an interactive 3D model. Select a control to interact.'
                    }
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto">
                    <div className="bg-white/50 rounded-lg p-3 text-center">
                      <RotateCw className={`h-6 w-6 mx-auto mb-1 ${activeControl === 'rotate' ? 'text-amber-600' : 'text-slate-600'}`} />
                      <div className="text-xs font-medium">Orbit</div>
                    </div>
                    <div className="bg-white/50 rounded-lg p-3 text-center">
                      <ZoomIn className="h-6 w-6 mx-auto mb-1 text-slate-600" />
                      <div className="text-xs font-medium">Zoom</div>
                    </div>
                    <div className="bg-white/50 rounded-lg p-3 text-center">
                      <Move className={`h-6 w-6 mx-auto mb-1 ${activeControl === 'pan' ? 'text-amber-600' : 'text-slate-600'}`} />
                      <div className="text-xs font-medium">Pan</div>
                    </div>
                    <div className="bg-white/50 rounded-lg p-3 text-center">
                      <Layers className="h-6 w-6 mx-auto mb-1 text-slate-600" />
                      <div className="text-xs font-medium">Layers</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Info Panel */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-slate-200">
                <div className="text-sm">
                  <div className="font-medium text-slate-900">Model Information</div>
                  <div className="text-slate-600 mt-1">
                    <div>Vertices: 2,847</div>
                    <div>Faces: 1,923</div>
                    <div>Materials: 12</div>
                    <div>Lighting: {lightingEnabled ? 'On' : 'Off'}</div>
                    <div>Materials: {materialsVisible ? 'Visible' : 'Hidden'}</div>
                  </div>
                </div>
              </div>

              {/* Performance Stats */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-slate-200">
                <div className="text-xs text-slate-600">
                  <div>FPS: 60</div>
                  <div>Render Time: 16ms</div>
                  <div>Zoom: {zoomLevel}%</div>
                  <div>View: {viewMode}</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Feature Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Eye className="h-6 w-6 text-white" />
            </div>
            <h3 className="ml-3 text-lg font-medium text-slate-900">Real-time Updates</h3>
          </div>
          <p className="text-slate-600">
            Changes to measurements and plans are reflected instantly in the 3D model.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
              <Layers className="h-6 w-6 text-white" />
            </div>
            <h3 className="ml-3 text-lg font-medium text-slate-900">Layer Control</h3>
          </div>
          <p className="text-slate-600">
            Toggle visibility of different building components for detailed analysis.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Palette className="h-6 w-6 text-white" />
            </div>
            <h3 className="ml-3 text-lg font-medium text-slate-900">Material Preview</h3>
          </div>
          <p className="text-slate-600">
            Visualize different finishes and materials directly on the 3D model.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Viewer3D;