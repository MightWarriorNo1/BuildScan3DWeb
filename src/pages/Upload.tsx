import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  Upload as UploadIcon, 
  FileText, 
  Image, 
  File, 
  X,
  CheckCircle,
  AlertCircle,
  Ruler,
  RotateCw
} from 'lucide-react';

const Upload = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [calibrationMode, setCalibrationMode] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [scale, setScale] = useState('');
  const [unit, setUnit] = useState('ft');

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      setFiles(prev => [...prev, ...droppedFiles]);
      simulateUpload(droppedFiles);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...selectedFiles]);
      simulateUpload(selectedFiles);
    }
  };

  const simulateUpload = (filesToUpload: File[]) => {
    filesToUpload.forEach(file => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
        }
        setUploadProgress(prev => ({ ...prev, [file.name]: progress }));
      }, 200);
    });
  };

  const removeFile = (fileName: string) => {
    setFiles(prev => prev.filter(file => file.name !== fileName));
    setUploadProgress(prev => {
      const newProgress = { ...prev };
      delete newProgress[fileName];
      return newProgress;
    });
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) {
      return Image;
    } else if (file.type === 'application/pdf') {
      return FileText;
    }
    return File;
  };

  const startCalibration = (file: File) => {
    setSelectedFile(file);
    setCalibrationMode(true);
  };

  const finishCalibration = () => {
    setCalibrationMode(false);
    setSelectedFile(null);
    setScale('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Upload Construction Plans</h1>
        <p className="mt-1 text-sm text-slate-500">
          Upload your construction plans and set calibration for accurate measurements
        </p>
      </div>

      {!calibrationMode ? (
        <>
          {/* Upload Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
              dragActive
                ? 'border-amber-500 bg-amber-50'
                : 'border-slate-300 bg-slate-50 hover:border-slate-400 hover:bg-slate-100'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <UploadIcon className="mx-auto h-16 w-16 text-slate-400" />
            <h3 className="mt-4 text-lg font-medium text-slate-900">
              Drop your construction plans here
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Support for PDF, JPG, PNG, CAD files up to 50MB
            </p>
            <div className="mt-6">
              <label className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 cursor-pointer transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
                <UploadIcon className="mr-2 h-5 w-5" />
                Choose Files
                <input
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,.dwg,.dxf"
                  onChange={handleFileInput}
                  className="sr-only"
                />
              </label>
            </div>
          </motion.div>

          {/* File List */}
          {files.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
            >
              <h3 className="text-lg font-medium text-slate-900 mb-4">
                Uploaded Files ({files.length})
              </h3>
              <div className="space-y-4">
                {files.map((file, index) => {
                  const Icon = getFileIcon(file);
                  const progress = uploadProgress[file.name] || 0;
                  const isComplete = progress === 100;
                  
                  return (
                    <div
                      key={file.name}
                      className="flex items-center p-4 bg-slate-50 rounded-lg border border-slate-200"
                    >
                      <div className="flex-shrink-0">
                        <Icon className="h-8 w-8 text-slate-600" />
                      </div>
                      <div className="ml-4 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-slate-900">
                            {file.name}
                          </p>
                          <div className="flex items-center space-x-2">
                            {isComplete && (
                              <button
                                onClick={() => startCalibration(file)}
                                className="inline-flex items-center px-3 py-1 text-xs font-medium text-amber-700 bg-amber-100 rounded-full hover:bg-amber-200 transition-colors duration-200"
                              >
                                <Ruler className="mr-1 h-3 w-3" />
                                Calibrate
                              </button>
                            )}
                            <button
                              onClick={() => removeFile(file.name)}
                              className="text-slate-400 hover:text-red-500 transition-colors duration-200"
                            >
                              <X className="h-5 w-5" />
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-slate-500">
                          {(file.size / 1024 / 1024).toFixed(1)} MB
                        </p>
                        <div className="mt-2">
                          <div className="flex items-center">
                            <div className="flex-1 bg-slate-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full transition-all duration-300 ${
                                  isComplete
                                    ? 'bg-green-500'
                                    : 'bg-gradient-to-r from-amber-500 to-orange-500'
                                }`}
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                            <div className="ml-2 flex items-center">
                              {isComplete ? (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              ) : (
                                <RotateCw className="h-4 w-4 text-amber-500 animate-spin" />
                              )}
                              <span className="ml-1 text-xs text-slate-600">
                                {Math.round(progress)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Upload Tips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-blue-50 border border-blue-200 rounded-xl p-6"
          >
            <div className="flex">
              <AlertCircle className="flex-shrink-0 h-5 w-5 text-blue-600 mt-0.5" />
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800">
                  Tips for Best Results
                </h3>
                <div className="mt-2 text-sm text-blue-700">
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Ensure plans are high resolution for accurate measurements</li>
                    <li>Include scale references or dimensions on your plans</li>
                    <li>Upload multiple views (floor plans, elevations, sections)</li>
                    <li>Calibrate each plan for precise measurement tools</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      ) : (
        /* Calibration Mode */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-900">
              Calibrate Plan: {selectedFile?.name}
            </h2>
            <button
              onClick={finishCalibration}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div className="aspect-w-4 aspect-h-3 bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center">
                <div className="text-center">
                  <Image className="mx-auto h-12 w-12 text-slate-400" />
                  <p className="mt-2 text-sm text-slate-500">
                    Plan preview will appear here
                  </p>
                </div>
              </div>
              <p className="mt-2 text-xs text-slate-500 text-center">
                Click and drag to set reference points for calibration
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Reference Scale
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={scale}
                    onChange={(e) => setScale(e.target.value)}
                    placeholder="Enter known distance"
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  >
                    <option value="ft">ft</option>
                    <option value="m">m</option>
                    <option value="in">in</option>
                    <option value="cm">cm</option>
                  </select>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex">
                  <AlertCircle className="flex-shrink-0 h-5 w-5 text-amber-600 mt-0.5" />
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-amber-800">
                      Calibration Instructions
                    </h3>
                    <div className="mt-1 text-sm text-amber-700">
                      <ol className="list-decimal pl-5 space-y-1">
                        <li>Find a dimension or scale on your plan</li>
                        <li>Click and drag between two reference points</li>
                        <li>Enter the known distance in the field above</li>
                        <li>Click "Save Calibration" to apply</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={finishCalibration}
                  className="flex-1 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors duration-200"
                >
                  Skip Calibration
                </button>
                <button
                  onClick={finishCalibration}
                  className="flex-1 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all duration-200 transform hover:scale-105"
                >
                  Save Calibration
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Upload;