import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Info, 
  CheckCircle2, 
  FileText,
  Loader2
} from 'lucide-react';
import { api } from '../services/api';

interface LGURate {
  id: string;
  type: string;
  basic: string;
  sef: string;
  total: string;
  examples: string;
}

const LGURates = () => {
  const [search, setSearch] = useState('');
  const [rates, setRates] = useState<LGURate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const fetchedRates = await api.getRates();
        setRates(fetchedRates);
      } catch (error) {
        console.error('Failed to fetch rates:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRates();
  }, []);

  const filteredRates = rates.filter(r => 
    r.type.toLowerCase().includes(search.toLowerCase()) || 
    r.examples.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto py-12 px-4"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black text-slate-900 mb-4">LGU Tax Rates & Guidelines</h2>
        <p className="text-slate-500 max-w-2xl mx-auto">Tax rates vary depending on the classification of the local government unit.</p>
      </div>

      <div className="mb-8 max-w-md mx-auto">
        <div className="relative">
          <Info className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search city or location type..."
            className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 transition-all outline-none font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-hidden bg-white rounded-[2rem] border border-slate-100 shadow-sm mb-16">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Location Type</th>
              <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Basic Tax Rate</th>
              <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">SEF Rate</th>
              <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Total Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredRates.length > 0 ? filteredRates.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-6">
                  <span className="font-bold text-slate-700 block">{row.type}</span>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">{row.examples}</span>
                </td>
                <td className="px-8 py-6 text-slate-600 font-medium">{row.basic}</td>
                <td className="px-8 py-6 text-slate-600 font-medium">{row.sef}</td>
                <td className="px-8 py-6 text-blue-600 font-black">{row.total}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan={4} className="px-8 py-12 text-center text-slate-400 font-medium">No results found for "{search}"</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-8 bg-blue-600 rounded-[2rem] text-white">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6" />
            Common Deadlines
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-blue-100">Annual Payment</span>
              <span className="font-bold">March 31</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-blue-100">1st Quarter</span>
              <span className="font-bold">March 31</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-blue-100">2nd Quarter</span>
              <span className="font-bold">June 30</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-blue-100">3rd Quarter</span>
              <span className="font-bold">Sept 30</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-100">4th Quarter</span>
              <span className="font-bold">Dec 31</span>
            </div>
          </div>
        </div>

        <div className="p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-600" />
            Required Documents
          </h3>
          <ul className="space-y-4">
            {[
              "Latest Tax Declaration (Original or Certified True Copy)",
              "Previous Year's Official Receipt (RPT Receipt)",
              "Valid Government ID of the Property Owner",
              "Special Power of Attorney (if paying for someone else)",
              "Title of Property (Transfer Certificate of Title)"
            ].map((doc, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-600">
                <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                </div>
                {doc}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-12 text-center text-slate-400 text-sm italic">
        *Rates and deadlines are based on the Local Government Code of 1991. Some LGUs may have specific ordinances that offer higher discounts or different deadlines.
      </p>
    </motion.div>
  );
};

export default LGURates;
