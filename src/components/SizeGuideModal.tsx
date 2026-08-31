import React, { useState } from 'react';
import { X, Ruler, CheckCircle2, Scissors, Info } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const SizeGuideModal: React.FC = () => {
  const { isSizeGuideOpen, setIsSizeGuideOpen } = useShop();
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');
  const [activeGarmentTab, setActiveGarmentTab] = useState<'sherwani' | 'kurta' | 'suit' | 'waistcoat'>('kurta');

  if (!isSizeGuideOpen) return null;

  const sizeCharts = {
    kurta: [
      { size: 'S (38)', chest: '40"', shoulder: '17.5"', sleeve: '24.5"', length: '40"', collar: '15.5"' },
      { size: 'M (40)', chest: '42"', shoulder: '18.0"', sleeve: '25.0"', length: '42"', collar: '16.0"' },
      { size: 'L (42)', chest: '44"', shoulder: '18.5"', sleeve: '25.5"', length: '43"', collar: '16.5"' },
      { size: 'XL (44)', chest: '46"', shoulder: '19.0"', sleeve: '26.0"', length: '44"', collar: '17.0"' },
      { size: 'XXL (46)', chest: '48"', shoulder: '19.5"', sleeve: '26.5"', length: '45"', collar: '17.5"' },
    ],
    sherwani: [
      { size: 'S (38)', chest: '39.5"', shoulder: '17.5"', sleeve: '25.0"', length: '44"', waist: '34"' },
      { size: 'M (40)', chest: '41.5"', shoulder: '18.25"', sleeve: '25.5"', length: '45"', waist: '36"' },
      { size: 'L (42)', chest: '43.5"', shoulder: '18.75"', sleeve: '26.0"', length: '46"', waist: '38"' },
      { size: 'XL (44)', chest: '45.5"', shoulder: '19.25"', sleeve: '26.5"', length: '46.5"', waist: '40"' },
      { size: 'Bespoke', chest: 'Custom', shoulder: 'Custom', sleeve: 'Custom', length: 'Custom', waist: 'Custom' },
    ],
    suit: [
      { size: '36R', chest: '38"', waist: '31"', shoulder: '17.5"', trouserWaist: '31"', trouserLength: '39"' },
      { size: '38R', chest: '40"', waist: '33"', shoulder: '18.0"', trouserWaist: '33"', trouserLength: '40"' },
      { size: '40R', chest: '42"', waist: '35"', shoulder: '18.5"', trouserWaist: '35"', trouserLength: '41"' },
      { size: '42R', chest: '44"', waist: '37"', shoulder: '19.0"', trouserWaist: '37"', trouserLength: '42"' },
      { size: '44R', chest: '46"', waist: '39"', shoulder: '19.5"', trouserWaist: '39"', trouserLength: '42.5"' },
    ],
    waistcoat: [
      { size: 'S', chest: '39"', waist: '35"', shoulder: '14.5"', length: '27"' },
      { size: 'M', chest: '41"', waist: '37"', shoulder: '15.0"', length: '28"' },
      { size: 'L', chest: '43"', waist: '39"', shoulder: '15.5"', length: '29"' },
      { size: 'XL', chest: '45"', waist: '41"', shoulder: '16.0"', length: '30"' },
      { size: 'XXL', chest: '47"', waist: '43"', shoulder: '16.5"', length: '31"' },
    ]
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => setIsSizeGuideOpen(false)}
      />

      <div className="relative bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl z-10 border border-slate-200 animate-scaleUp">
        
        {/* Header */}
        <div className="p-6 bg-[#071530] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-900 text-amber-300 flex items-center justify-center border border-blue-800">
              <Ruler className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base tracking-wider uppercase">
                Afzaal Rajput Sizing Guide
              </h3>
              <p className="text-[11px] text-slate-300">Imperial Master Cutter Standard Measurements</p>
            </div>
          </div>

          <button
            id="close-sizeguide-btn"
            onClick={() => setIsSizeGuideOpen(false)}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-blue-900 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Garment Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
            {[
              { id: 'kurta', label: 'Kurta Pajama Sets' },
              { id: 'sherwani', label: 'Embroidered Sherwanis' },
              { id: 'suit', label: 'Bespoke Suits & Tuxedos' },
              { id: 'waistcoat', label: 'Tailored Waistcoats' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveGarmentTab(tab.id as any)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  activeGarmentTab === tab.id
                    ? 'bg-blue-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3">Standard Size</th>
                  <th className="p-3">Chest</th>
                  <th className="p-3">Shoulder</th>
                  <th className="p-3">Sleeve</th>
                  <th className="p-3">Length</th>
                  {activeGarmentTab === 'kurta' && <th className="p-3">Collar</th>}
                  {activeGarmentTab === 'sherwani' && <th className="p-3">Waist</th>}
                  {activeGarmentTab === 'suit' && <th className="p-3">Trouser Waist</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {sizeCharts[activeGarmentTab].map((row: any, idx) => (
                  <tr key={idx} className="hover:bg-blue-50/50 transition-colors">
                    <td className="p-3 font-bold text-blue-950">{row.size}</td>
                    <td className="p-3">{row.chest}</td>
                    <td className="p-3">{row.shoulder}</td>
                    <td className="p-3">{row.sleeve}</td>
                    <td className="p-3">{row.length}</td>
                    {row.collar && <td className="p-3">{row.collar}</td>}
                    {row.waist && <td className="p-3">{row.waist}</td>}
                    {row.trouserWaist && <td className="p-3">{row.trouserWaist}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bespoke Sizing Banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <Scissors className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wide">
                Need Custom Bespoke Sizing?
              </h4>
              <p className="text-xs text-amber-800 leading-relaxed mt-0.5">
                Every Sherwani and Formal Suit can be custom-made to your exact body measurements without extra charge. Choose "Custom Bespoke" when adding to bag, or save your measurements inside your Client Dashboard.
              </p>
            </div>
          </div>

          {/* Measuring Instructions */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Info className="w-4 h-4 text-blue-900" />
              How to Measure at Home
            </h4>
            <ul className="text-xs text-slate-600 space-y-1.5 pl-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-900 flex-shrink-0 mt-0.5" />
                <span><strong>Chest:</strong> Measure horizontally around the fullest part of your chest, keeping the tape snug under the arms.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-900 flex-shrink-0 mt-0.5" />
                <span><strong>Shoulder:</strong> Measure straight across the back from the tip of the left shoulder seam to the right shoulder seam.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-900 flex-shrink-0 mt-0.5" />
                <span><strong>Sleeve Length:</strong> Measure from the top edge of the shoulder bone down to the base of the wrist.</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
};
