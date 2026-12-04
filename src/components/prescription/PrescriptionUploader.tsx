import React, { useRef, useState } from 'react';
import { Upload, Camera, RotateCw, Crop, FileText, ZoomIn } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface PrescriptionUploaderProps {
  previewTitle: string;
  uploadedImageUrl: string | null;
  onSelectFile: (url: string, name: string) => void;
  onSelectSample: (sampleKey: 'rx-101' | 'rx-102') => void;
}

export const PrescriptionUploader: React.FC<PrescriptionUploaderProps> = ({
  previewTitle,
  uploadedImageUrl,
  onSelectFile,
  onSelectSample,
}) => {
  const { language } = useApp();
  const isBn = language === 'bn';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [rotation, setRotation] = useState(0);
  const [cropped, setCropped] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    onSelectFile(url, file.name);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-base text-[#243B35]">
          {isBn ? 'প্রেসক্রিপশন ডকুমেন্ট' : 'Prescription document'}
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#137D68] hover:bg-[#0E6150] text-white text-xs font-semibold cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{isBn ? 'আপলোড করুন' : 'Upload prescription'}</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectSample('rx-101')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#DDF3EB] hover:bg-[#caeadd] text-[#137D68] text-xs font-semibold cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{isBn ? 'নমুনা ক্যাপচার' : 'Capture sample'}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,.pdf"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {/* Preview Box */}
      <div className="relative rounded-xl border-2 border-dashed border-[#CFE2DC] bg-[#F5F8F7] min-h-[260px] flex flex-col items-center justify-center p-4 overflow-hidden">
        {uploadedImageUrl ? (
          <img
            src={uploadedImageUrl}
            alt="Uploaded prescription preview"
            style={{
              transform: `rotate(${rotation}deg) scale(${cropped ? 1.15 : 1})`,
            }}
            className="max-h-64 rounded-lg shadow transition-transform duration-200 object-contain"
          />
        ) : (
          /* Clean SVG / HTML Mock Handwritten Prescription Placeholder */
          <div
            style={{
              transform: `rotate(${rotation}deg) scale(${cropped ? 1.08 : 1})`,
            }}
            className="w-full max-w-sm bg-white rounded-xl border border-[#DCEAE5] p-5 shadow-xs space-y-3 transition-transform duration-200"
          >
            <div className="flex items-center justify-between border-b border-[#E8F1EE] pb-2">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#137D68]" />
                <span className="text-xs font-bold text-[#243B35]">{previewTitle}</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold">
                Sample placeholder
              </span>
            </div>
            <div className="space-y-2 font-mono text-xs text-[#3C5850]">
              <p className="text-[#6B857D]">Rx (Illustrative Sample Slip)</p>
              <div className="p-2 rounded bg-[#F5F8F7] border border-[#E2EEEA]">
                1. Cap. Moxacil 250 mg — <span className="text-amber-700 font-semibold">[unclear freq]</span> × 5 days
              </div>
              <div className="p-2 rounded bg-[#F5F8F7] border border-[#E2EEEA]">
                2. Tab. Napa 500 mg — <span className="text-amber-700 font-semibold">[1+0+1?]</span> × 3 days
              </div>
            </div>
            <p className="text-[10px] text-[#6B857D] italic">
              Not a real clinical prescription — illustrative document preview.
            </p>
          </div>
        )}
      </div>

      {/* Rotate / Crop / Sample Switch Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRotation((r) => (r + 90) % 360)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCEAE5] hover:bg-[#F5F8F7] text-xs font-medium cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>{isBn ? 'ঘোরান' : 'Rotate'}</span>
          </button>
          <button
            type="button"
            onClick={() => setCropped((c) => !c)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
              cropped
                ? 'bg-[#DDF3EB] border-[#137D68] text-[#137D68]'
                : 'border-[#DCEAE5] hover:bg-[#F5F8F7]'
            }`}
          >
            {cropped ? <ZoomIn className="w-3.5 h-3.5" /> : <Crop className="w-3.5 h-3.5" />}
            <span>{cropped ? (isBn ? 'ক্রপ সক্রিয়' : 'Cropped view') : isBn ? 'ক্রপ' : 'Crop'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#526D65]">{isBn ? 'নমুনা:' : 'Samples:'}</span>
          <button
            type="button"
            onClick={() => onSelectSample('rx-101')}
            className="text-[#137D68] font-semibold hover:underline cursor-pointer"
          >
            #101
          </button>
          <button
            type="button"
            onClick={() => onSelectSample('rx-102')}
            className="text-[#137D68] font-semibold hover:underline cursor-pointer"
          >
            #102
          </button>
        </div>
      </div>
    </div>
  );
};
