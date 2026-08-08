import React, { useState } from 'react';
import { FileText, Download, CheckCircle2, ShieldCheck, FileCheck, FileSignature, UploadCloud, Eye, X } from 'lucide-react';

export default function DocumentsSection() {
  const [documents] = useState([
    {
      id: 'DOC-01',
      title: 'Rent-to-Buy Master Agreement',
      category: 'Contract',
      date: '12 January 2026',
      size: '1.8 MB',
      type: 'PDF Document',
      icon: FileSignature,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200'
    },
    {
      id: 'DOC-02',
      title: 'Monthly Statement - July 2026',
      category: 'Invoice',
      date: '15 July 2026',
      size: '420 KB',
      type: 'PDF Document',
      icon: FileText,
      color: 'text-blue-600 bg-blue-50 border-blue-200'
    },
    {
      id: 'DOC-03',
      title: 'Comprehensive Insurance Policy Certificate',
      category: 'Insurance',
      date: '12 January 2026',
      size: '2.4 MB',
      type: 'PDF Document',
      icon: ShieldCheck,
      color: 'text-purple-600 bg-purple-50 border-purple-200'
    },
    {
      id: 'DOC-04',
      title: 'Identity & UK Driving License Verification',
      category: 'Verification',
      date: '10 January 2026',
      size: '1.1 MB',
      type: 'PDF Document',
      icon: FileCheck,
      color: 'text-amber-600 bg-amber-50 border-amber-200'
    }
  ]);

  const [downloadAlert, setDownloadAlert] = useState(null);

  const handleDownload = (docTitle) => {
    setDownloadAlert(`Preparing download for "${docTitle}"...`);
    setTimeout(() => setDownloadAlert(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-[#0b121b] tracking-tight">Documents Repository</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Access and download your rental agreements, monthly invoices, insurance certificates, and ID records.
          </p>
        </div>
      </div>

      {downloadAlert && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{downloadAlert}</span>
          </div>
          <button onClick={() => setDownloadAlert(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {documents.map((doc) => {
          const IconComp = doc.icon;
          return (
            <div
              key={doc.id}
              className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className={`p-3 rounded-xl border shrink-0 ${doc.color}`}>
                  <IconComp className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                      {doc.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">{doc.size}</span>
                  </div>
                  <h3 className="text-sm font-black text-[#0b121b] leading-snug">{doc.title}</h3>
                  <p className="text-[11px] text-slate-400 font-medium">Added on {doc.date}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-slate-500">{doc.type}</span>
                <button
                  onClick={() => handleDownload(doc.title)}
                  className="bg-[#0b121b] hover:bg-[#1a283a] text-white font-extrabold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#8cc63f]" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Upload supplementary documents card */}
      <div className="bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-6 text-center space-y-3">
        <div className="w-12 h-12 bg-white text-[#8cc63f] rounded-full flex items-center justify-center mx-auto shadow-xs border border-slate-200">
          <UploadCloud className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-sm font-black text-[#0b121b]">Need to submit additional documents?</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto mt-0.5">
            Upload updated proof of address, updated driving licenses, or bank statements for verification.
          </p>
        </div>
        <button
          onClick={() => handleDownload('Upload Dialog')}
          className="bg-white hover:bg-slate-100 text-[#0b121b] font-bold border border-slate-300 px-4 py-2 rounded-xl text-xs inline-flex items-center gap-2 cursor-pointer transition-colors"
        >
          <span>Select File to Upload</span>
        </button>
      </div>
    </div>
  );
}
