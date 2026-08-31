import React from 'react';
import { ShieldCheck, Lock, Scissors, Eye, FileText, CheckCircle2 } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-blue-900 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded">
          Legal & Trust
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#071530]">
          Privacy Policy & Patron Terms of Service
        </h1>
        <p className="text-xs text-slate-500">
          Last Updated: February 2026 • Afzaal Rajput Haute Couture Private Limited (Lahore, Pakistan)
        </p>
      </div>

      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
        
        {/* Section 1 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-blue-900 font-display font-bold text-base sm:text-lg">
            <ShieldCheck className="w-5 h-5" />
            <h3>1. Patron Measurement Confidentiality</h3>
          </div>
          <p>
            At Afzaal Rajput, your personal measurements, body profiles, and bespoke tailoring preferences are treated with the highest degree of privacy. Measurement records stored in our atelier database are accessed exclusively by certified master cutters and pattern designers for the sole purpose of drafting your garments. We never sell, lease, or monetize patron information to third-party advertising networks.
          </p>
        </div>

        {/* Section 2 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-blue-900 font-display font-bold text-base sm:text-lg">
            <Lock className="w-5 h-5" />
            <h3>2. Secure Payment Processing in Pakistan</h3>
          </div>
          <p>
            All financial transactions processed on this store—including <strong>Cash on Delivery (COD)</strong>, <strong>EasyPaisa</strong>, <strong>JazzCash</strong>, <strong>Direct IBFT Bank Transfers</strong>, and <strong>Visa/Mastercard card gateways</strong>—are protected by industry-standard 256-bit SSL encryption. We do not store raw card CVV credentials on our local servers. EasyPaisa and JazzCash mobile authorizations occur via secure direct telco push gateways.
          </p>
        </div>

        {/* Section 3 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-blue-900 font-display font-bold text-base sm:text-lg">
            <Scissors className="w-5 h-5" />
            <h3>3. Lifetime Alteration Guarantee & Return Policy</h3>
          </div>
          <p>
            Because bespoke garments are individually hand-cut to your specific body dimensions, we do not accept standard returns on custom-stitched Sherwanis or Prince Coats. However, we stand behind our workmanship with our signature <strong>Lifetime Alteration Warranty</strong>:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li>Complimentary alteration adjustments are provided at any of our flagship boutiques in Lahore, Karachi, and Islamabad.</li>
            <li>In the rare event of a fabric defect or mismatch with agreed specifications, a full remake or credit note is issued promptly.</li>
            <li>Standard off-the-rack accessories and ready-to-wear kurtas can be exchanged within 7 days in pristine, unworn condition with original tags intact.</li>
          </ul>
        </div>

        {/* Section 4 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-blue-900 font-display font-bold text-base sm:text-lg">
            <Eye className="w-5 h-5" />
            <h3>4. Courier Logistics & Inspection Handover</h3>
          </div>
          <p>
            Nationwide Pakistani consignments are dispatched via TCS Express and Leopard Courier with tracked Airway Bills. Patrons selecting Cash on Delivery are provided an official invoice sealed with the Afzaal Rajput royal crest at handover.
          </p>
        </div>

        {/* Section 5 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-blue-900 font-display font-bold text-base sm:text-lg">
            <FileText className="w-5 h-5" />
            <h3>5. Contacting the Legal & Data Officer</h3>
          </div>
          <p>
            For any queries concerning this policy or to request data erasure from our bespoke register, please write to <strong>legal@afzaalrajput.com</strong> or visit our Lahore flagship atelier at MM Alam Road, Gulberg III.
          </p>
        </div>

      </div>

    </div>
  );
};
