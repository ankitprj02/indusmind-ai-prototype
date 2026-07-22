import React, { useState } from 'react';
import { UploadCloud, File, FileText, CheckCircle, AlertCircle, X } from 'lucide-react';

export default function UploadDocuments() {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([
    { id: 1, name: 'Turbine_A42_Maintenance_Manual_v2.pdf', size: '4.2 MB', status: 'processed', date: 'Just now' },
    { id: 2, name: 'Safety_Compliance_Q3_2025.pdf', size: '1.8 MB', status: 'processing', date: '2 mins ago' },
    { id: 3, name: 'Compressor_B_Schematics.pdf', size: '8.5 MB', status: 'error', date: '1 hour ago' }
  ]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // Simulation: would handle file drop here
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-industrial-900">Document Upload Hub</h1>
        <p className="text-industrial-500 mt-1">Upload technical manuals, schematics, and compliance reports to train the AI.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div 
            className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center transition-all ${
              isDragging 
                ? 'border-primary bg-primary/5' 
                : 'border-industrial-300 bg-white hover:border-primary/50'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <UploadCloud size={32} className="text-primary" />
            </div>
            <h3 className="text-lg font-bold text-industrial-900 mb-2">Drag & Drop Files Here</h3>
            <p className="text-industrial-500 text-sm text-center max-w-md mb-6">
              Support for PDFs, DOCX, and scanned schematics. Files will be automatically processed and vectorized for the AI Knowledge Base.
            </p>
            <button className="btn-primary">Browse Files</button>
            <p className="text-xs text-industrial-400 mt-4">Max file size: 50MB</p>
          </div>

          <div className="card">
            <h3 className="text-lg font-bold text-industrial-900 mb-4">Supported Document Types</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-industrial-100 rounded-lg flex items-start gap-3">
                <FileText className="text-blue-500" />
                <div>
                  <h4 className="font-semibold text-sm">Manuals</h4>
                  <p className="text-xs text-industrial-500">Equipment manuals & operating procedures</p>
                </div>
              </div>
              <div className="p-4 border border-industrial-100 rounded-lg flex items-start gap-3">
                <File className="text-teal-500" />
                <div>
                  <h4 className="font-semibold text-sm">Compliance</h4>
                  <p className="text-xs text-industrial-500">Safety & regulatory documents</p>
                </div>
              </div>
              <div className="p-4 border border-industrial-100 rounded-lg flex items-start gap-3">
                <FileText className="text-purple-500" />
                <div>
                  <h4 className="font-semibold text-sm">Reports</h4>
                  <p className="text-xs text-industrial-500">Historical maintenance logs</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card h-fit">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-industrial-900">Recent Uploads</h3>
            <span className="text-sm text-primary font-medium cursor-pointer hover:underline">Clear all</span>
          </div>
          
          <div className="space-y-4">
            {files.map(file => (
              <div key={file.id} className="p-3 border border-industrial-100 rounded-lg hover:shadow-md transition-shadow group">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 overflow-hidden">
                    <div className="mt-1">
                      {file.status === 'processed' ? <CheckCircle size={16} className="text-green-500" /> : 
                       file.status === 'processing' ? <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin"></div> :
                       <AlertCircle size={16} className="text-red-500" />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-industrial-800 truncate">{file.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-industrial-500">{file.size}</span>
                        <span className="w-1 h-1 rounded-full bg-industrial-300"></span>
                        <span className="text-xs text-industrial-500">{file.date}</span>
                      </div>
                      {file.status === 'processing' && (
                        <div className="w-full bg-industrial-100 rounded-full h-1 mt-2">
                          <div className="bg-primary h-1 rounded-full w-[45%] animate-pulse"></div>
                        </div>
                      )}
                      {file.status === 'error' && (
                        <p className="text-[10px] text-red-500 mt-1">Failed to parse PDF content. Document may be encrypted.</p>
                      )}
                    </div>
                  </div>
                  <button className="text-industrial-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    <X size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
