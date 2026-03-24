import React, { useState, useEffect, useMemo } from 'react';
import { 
  Calculator, 
  MapPin, 
  Building2, 
  Info, 
  ArrowRight, 
  CheckCircle2, 
  FileText, 
  Mail,
  ShieldCheck,
  TrendingUp,
  ChevronDown,
  Download,
  BookOpen,
  Table,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Tab Content Components ---
const HowItWorks = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-5xl mx-auto py-12 px-4"
  >
    <div className="text-center mb-16">
      <h2 className="text-4xl font-black text-slate-900 mb-4">How RPT is Calculated</h2>
      <p className="text-slate-500 max-w-2xl mx-auto">Understanding the formula behind your real property tax helps you plan your finances better.</p>
    </div>

    <div className="grid md:grid-cols-2 gap-8 mb-20">
      {[
        {
          step: "01",
          title: "Fair Market Value (FMV)",
          desc: "This is the value of your property as determined by the LGU's Assessor's Office. It's usually found on your Tax Declaration.",
          details: "FMV is updated every 3 years by the LGU through a General Revision of Assessments.",
          icon: Building2
        },
        {
          step: "02",
          title: "Assessment Level",
          desc: "A percentage (e.g., 20% for residential land) applied to the FMV to get the Assessed Value.",
          details: "Levels vary by property kind (land, building, machinery) and use (residential, commercial, etc.).",
          icon: Table
        },
        {
          step: "03",
          title: "Tax Rate",
          desc: "Cities usually have a 2% rate, while provinces have 1%. This is applied to the Assessed Value.",
          details: "This is the 'Basic Tax' component of your total property tax bill.",
          icon: TrendingUp
        },
        {
          step: "04",
          title: "Special Education Fund (SEF)",
          desc: "An additional 1% tax on the Assessed Value, mandated by law for public schools.",
          details: "The SEF is collected alongside the basic tax and is used exclusively for local schools.",
          icon: BookOpen
        }
      ].map((item, i) => (
        <div key={i} className="flex flex-col gap-4 p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl">
              {item.step}
            </div>
            <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
          </div>
          <div>
            <p className="text-slate-600 leading-relaxed mb-4">{item.desc}</p>
            <div className="p-4 bg-slate-50 rounded-2xl text-xs text-slate-500 italic border border-slate-100">
              {item.details}
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Example Calculation Section */}
    <div className="bg-slate-900 rounded-[3rem] p-12 text-white mb-20 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-32 -mt-32" />
      <div className="relative z-10">
        <h3 className="text-3xl font-black mb-8">Example Calculation</h3>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-slate-400 leading-relaxed">
              Let's say you own a residential house in Quezon City with a Fair Market Value of <span className="text-white font-bold">₱5,000,000</span>.
            </p>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <span className="text-slate-400">Fair Market Value</span>
                <span className="font-bold">₱5,000,000</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <span className="text-slate-400">Assessment Level (20%)</span>
                <span className="font-bold">x 0.20</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/10 pb-2 text-blue-400">
                <span>Assessed Value</span>
                <span className="font-bold">₱1,000,000</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <span className="text-slate-400">Basic Tax (2%)</span>
                <span className="font-bold">₱20,000</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <span className="text-slate-400">SEF Tax (1%)</span>
                <span className="font-bold">₱10,000</span>
              </div>
              <div className="flex justify-between items-center pt-4 text-2xl font-black">
                <span className="text-white">Total Annual Tax</span>
                <span className="text-green-400">₱30,000</span>
              </div>
            </div>
          </div>
          <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-400" />
              Key Takeaways
            </h4>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0" />
                Paying before the deadline can save you up to ₱6,000 (20% discount).
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0" />
                Late payments incur a 2% monthly penalty (up to ₱600/month in this case).
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0" />
                Quarterly payments are available if the annual total is too high to pay at once.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    {/* Glossary Section */}
    <div className="mb-20">
      <h3 className="text-2xl font-bold text-slate-900 mb-8">Common Terms</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        {[
          { term: "Ad Valorem Tax", def: "A tax based on the value of real property." },
          { term: "Assessed Value", def: "The value of the property multiplied by the assessment level." },
          { term: "Tax Declaration", def: "A document issued by the LGU showing the property's value and tax due." },
          { term: "Tax Amnesty", def: "A limited-time opportunity to pay unpaid taxes without penalties." },
          { term: "Idle Land Tax", def: "An additional tax on lands that are not being used or developed." },
          { term: "Transfer Tax", def: "Tax paid when ownership of a property is transferred to another person." }
        ].map((item, i) => (
          <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="block font-bold text-slate-900 mb-1">{item.term}</span>
            <p className="text-slate-500 text-sm">{item.def}</p>
          </div>
        ))}
      </div>
    </div>

    {/* FAQ Section */}
    <div className="max-w-3xl mx-auto">
      <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Frequently Asked Questions</h3>
      <div className="space-y-4">
        {[
          {
            q: "When is the deadline for RPT payment?",
            a: "The annual deadline is usually March 31. For quarterly payments, deadlines are March 31, June 30, September 30, and December 31."
          },
          {
            q: "Where can I pay my property tax?",
            a: "You can pay at the Land Tax Division of the City or Municipal Treasurer's Office. Many LGUs now offer online payment portals."
          },
          {
            q: "What happens if I don't pay?",
            a: "Unpaid taxes accrue a 2% monthly penalty. If left unpaid for years, the LGU may auction your property to recover the tax debt."
          }
        ].map((faq, i) => (
          <div key={i} className="p-6 bg-white rounded-2xl border border-slate-100">
            <h4 className="font-bold text-slate-900 mb-2">{faq.q}</h4>
            <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

const LGURates = () => {
  const [search, setSearch] = useState('');
  const rates = [
    { type: "Metro Manila Cities", basic: "2.0%", sef: "1.0%", total: "3.0%", examples: "Quezon City, Makati, Manila" },
    { type: "Highly Urbanized Cities", basic: "2.0%", sef: "1.0%", total: "3.0%", examples: "Cebu City, Davao City" },
    { type: "Component Cities", basic: "2.0%", sef: "1.0%", total: "3.0%", examples: "Antipolo, Bacoor, Imus" },
    { type: "Provinces", basic: "1.0%", sef: "1.0%", total: "2.0%", examples: "Laguna, Cavite, Bulacan" },
    { type: "Municipalities (Metro Manila)", basic: "2.0%", sef: "1.0%", total: "3.0%", examples: "Pateros" },
    { type: "Municipalities (Provinces)", basic: "1.0%", sef: "1.0%", total: "2.0%", examples: "Kawit, Binan, Silang" }
  ];

  const filteredRates = rates.filter(r => 
    r.type.toLowerCase().includes(search.toLowerCase()) || 
    r.examples.toLowerCase().includes(search.toLowerCase())
  );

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
            {filteredRates.length > 0 ? filteredRates.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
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

const Blog = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-6xl mx-auto py-12 px-4"
  >
    <div className="text-center mb-16">
      <h2 className="text-4xl font-black text-slate-900 mb-4">Tax Tips & Insights</h2>
      <p className="text-slate-500 max-w-2xl mx-auto">Stay informed with the latest news and guides on property ownership in the Philippines.</p>
    </div>

    {/* Featured Post */}
    <div className="mb-16">
      <div className="group bg-slate-900 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row items-center cursor-pointer hover:shadow-2xl transition-all">
        <div className="lg:w-1/2 h-80 lg:h-[500px] overflow-hidden">
          <img src="https://picsum.photos/seed/featured/1200/800" alt="Featured" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
        </div>
        <div className="lg:w-1/2 p-12 lg:p-16">
          <span className="inline-block bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-6">Featured Article</span>
          <h3 className="text-3xl lg:text-4xl font-black text-white mb-6 leading-tight group-hover:text-blue-400 transition-colors">The Ultimate 2024 Guide to Real Property Tax in the Philippines</h3>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">Everything you need to know about RPT, from assessment levels to payment channels and how to save thousands on discounts.</p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
              <FileText className="text-blue-400 w-6 h-6" />
            </div>
            <div>
              <span className="block text-white font-bold">Admin Team</span>
              <span className="text-slate-500 text-xs uppercase tracking-widest font-bold">15 Min Read</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      {[
        {
          title: "5 Ways to Lower Your Property Tax",
          excerpt: "Learn about tax amnesties, early payment discounts, and how to appeal your property assessment.",
          date: "Mar 15, 2024",
          category: "Guides",
          image: "https://picsum.photos/seed/tax1/800/600"
        },
        {
          title: "Understanding the Tax Reform (TRAIN Law)",
          excerpt: "How recent changes in Philippine law affect property owners and inheritance taxes.",
          date: "Mar 10, 2024",
          category: "Legal",
          image: "https://picsum.photos/seed/tax2/800/600"
        },
        {
          title: "Guide to Buying Property in the Philippines",
          excerpt: "A comprehensive guide for first-time home buyers, covering titles, taxes, and fees.",
          date: "Mar 05, 2024",
          category: "Real Estate",
          image: "https://picsum.photos/seed/tax3/800/600"
        },
        {
          title: "Online RPT Payment: Which Cities Support It?",
          excerpt: "A list of LGUs that now allow you to pay your property taxes from the comfort of your home.",
          date: "Feb 28, 2024",
          category: "Tech",
          image: "https://picsum.photos/seed/tax4/800/600"
        },
        {
          title: "What is the Special Education Fund (SEF)?",
          excerpt: "Ever wondered where that extra 1% goes? We break down how your taxes support local schools.",
          date: "Feb 20, 2024",
          category: "Education",
          image: "https://picsum.photos/seed/tax5/800/600"
        },
        {
          title: "Common Mistakes in Tax Declarations",
          excerpt: "Avoid these frequent errors that could lead to overpaying or penalties in the future.",
          date: "Feb 12, 2024",
          category: "Tips",
          image: "https://picsum.photos/seed/tax6/800/600"
        }
      ].map((post, i) => (
        <div key={i} className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer">
          <div className="h-56 overflow-hidden relative">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-blue-600 uppercase tracking-widest shadow-sm">
              {post.category}
            </div>
          </div>
          <div className="p-8">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 block">{post.date}</span>
            <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">{post.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-2">{post.excerpt}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest">
                Read Article <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

// --- Mock Data (In a real app, this comes from Filament/MySQL) ---
const LOCATIONS = [
  { id: 1, name: 'Quezon City', rate: 2.0, type: 'City' },
  { id: 2, name: 'Makati City', rate: 2.0, type: 'City' },
  { id: 3, name: 'Cebu City', rate: 2.0, type: 'City' },
  { id: 4, name: 'Davao City', rate: 2.0, type: 'City' },
  { id: 5, name: 'Cavite (Province)', rate: 1.0, type: 'Province' },
  { id: 6, name: 'Laguna (Province)', rate: 1.0, type: 'Province' },
];

const PROPERTY_KINDS = [
  { id: 'land', name: 'Land' },
  { id: 'building', name: 'Building' },
  { id: 'machinery', name: 'Machinery' },
  { id: 'others', name: 'Others' },
];

const PROPERTY_TYPES = [
  { id: 'res', name: 'Residential' },
  { id: 'com', name: 'Commercial' },
  { id: 'ind', name: 'Industrial' },
  { id: 'agr', name: 'Agricultural' },
];

export default function App() {
  const [marketValue, setMarketValue] = useState<string>('');
  const [locationId, setLocationId] = useState<number>(1);
  const [propertyKind, setPropertyKind] = useState<string>('land');
  const [propertyType, setPropertyType] = useState<string>('res');
  const [paymentTiming, setPaymentTiming] = useState<'early' | 'on-time' | 'late'>('on-time');
  const [paymentType, setPaymentType] = useState<'annual' | 'quarterly'>('annual');
  const [startQuarter, setStartQuarter] = useState<number>(1);
  const [endQuarter, setEndQuarter] = useState<number>(4);
  const [discountRate, setDiscountRate] = useState<number>(10);
  const [monthsDelayed, setMonthsDelayed] = useState<number>(0);
  const [showResults, setShowResults] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [idleMessage, setIdleMessage] = useState('Ready to crunch some numbers?');
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [activeTab, setActiveTab] = useState<'calculator' | 'how-it-works' | 'lgu-rates' | 'blog'>('calculator');

  const IDLE_MESSAGES = [
    "Ready to crunch some numbers?",
    "I'm basically a calculator with a personality.",
    "Taxes: The only thing certain besides... well, you know.",
    "Found any loose change in the couch for that RPT?",
    "I've solved Minesweeper twice while waiting. Your turn!",
    "Early payment is like a high-five from your future self.",
    "I'm here to help you save. Think of me as your financial wingman.",
    "Just hanging out, waiting for some juicy market values.",
    "If I had a nickel for every tax I've calculated... I'd owe taxes on them.",
    "Tax season: Like a marathon, but with more paperwork.",
    "Don't let the numbers scare you. I'm right here.",
    "Did you know? 'Tax' comes from the Latin 'taxare', meaning 'to estimate'. I'm very good at it.",
    "I'm currently 98% math and 2% coffee (metaphorically).",
    "Ready when you are! No pressure, but the LGU is watching. (Just kidding... mostly.)"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const randomMessage = IDLE_MESSAGES[Math.floor(Math.random() * IDLE_MESSAGES.length)];
      setIdleMessage(randomMessage);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // --- Advanced Assessment Level Logic ---
  const getAssessmentLevel = (kind: string, type: string, value: number): number => {
    if (kind === 'land') {
      if (type === 'res') return 20;
      if (type === 'agr') return 40;
      return 50; // Commercial/Industrial
    }

    if (kind === 'machinery') {
      if (type === 'res') return 40;
      if (type === 'agr') return 40;
      return 80; // Commercial/Industrial
    }

    if (kind === 'building') {
      if (type === 'res') {
        if (value <= 175000) return 0;
        if (value <= 300000) return 10;
        if (value <= 500000) return 20;
        if (value <= 750000) return 25;
        if (value <= 1000000) return 30;
        if (value <= 2000000) return 35;
        if (value <= 5000000) return 40;
        if (value <= 10000000) return 50;
        return 60;
      }
      if (type === 'com' || type === 'ind') {
        if (value <= 300000) return 25;
        if (value <= 500000) return 30;
        if (value <= 750000) return 35;
        if (value <= 1000000) return 40;
        if (value <= 2000000) return 45;
        if (value <= 5000000) return 50;
        if (value <= 10000000) return 60;
        return 70;
      }
      if (type === 'agr') {
        if (value <= 175000) return 25;
        if (value <= 300000) return 30;
        if (value <= 500000) return 35;
        if (value <= 750000) return 40;
        if (value <= 1000000) return 45;
        return 50;
      }
    }

    return 20; // Default fallback
  };

  // --- Calculation Logic ---
  const results = useMemo(() => {
    const value = parseFloat(marketValue.replace(/,/g, '')) || 0;
    const location = LOCATIONS.find(l => l.id === locationId);
    
    if (!location || value <= 0) return null;

    const level = getAssessmentLevel(propertyKind, propertyType, value);
    const assessedValue = value * (level / 100);
    const basicTax = assessedValue * (location.rate / 100);
    const sefTax = assessedValue * 0.01; 
    const annualSubTotal = basicTax + sefTax;

    const numQuarters = paymentType === 'annual' ? 4 : Math.max(1, endQuarter - startQuarter + 1);
    const subTotal = (annualSubTotal / 4) * numQuarters;

    const discount = paymentTiming === 'early' ? subTotal * (discountRate / 100) : 0;
    const penaltyRate = paymentTiming === 'late' ? Math.min(monthsDelayed * 2, 72) : 0;
    const penalty = subTotal * (penaltyRate / 100);
    const totalTax = subTotal - discount + penalty;

    return {
      level,
      assessedValue,
      basicTax,
      sefTax,
      annualSubTotal,
      numQuarters,
      subTotal,
      discount,
      penalty,
      totalTax,
      monthly: totalTax / 12
    };
  }, [marketValue, locationId, propertyKind, propertyType, paymentTiming, paymentType, startQuarter, endQuarter, discountRate, monthsDelayed]);

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
    }).format(num);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
      {/* --- Navigation --- */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('calculator')}>
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Calculator className="text-white w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">HYC-TaxCalc<span className="text-blue-600">PH</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <button 
              onClick={() => setActiveTab('calculator')}
              className={`transition-colors ${activeTab === 'calculator' ? 'text-blue-600 font-bold' : 'hover:text-blue-600'}`}
            >
              Calculator
            </button>
            <button 
              onClick={() => setActiveTab('how-it-works')}
              className={`transition-colors ${activeTab === 'how-it-works' ? 'text-blue-600 font-bold' : 'hover:text-blue-600'}`}
            >
              How it Works
            </button>
            <button 
              onClick={() => setActiveTab('lgu-rates')}
              className={`transition-colors ${activeTab === 'lgu-rates' ? 'text-blue-600 font-bold' : 'hover:text-blue-600'}`}
            >
              LGU Rates
            </button>
            <button 
              onClick={() => setActiveTab('blog')}
              className={`transition-colors ${activeTab === 'blog' ? 'text-blue-600 font-bold' : 'hover:text-blue-600'}`}
            >
              Blog
            </button>
            <button className="bg-slate-900 text-white px-5 py-2 rounded-full hover:bg-blue-600 transition-all">
              Get Expert Advice
            </button>
          </div>
        </div>
      </nav>

      {/* --- Main Content --- */}
      <main>
        {activeTab === 'calculator' && (
          <>
            {/* --- Hero Section --- */}
            <section className="relative pt-16 pb-24 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/50 rounded-full blur-3xl" />
                <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-indigo-100/50 rounded-full blur-3xl" />
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  {/* Left: Copy */}
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                      <ShieldCheck className="w-4 h-4" />
                      Updated for 2024 LGU Guidelines
                    </div>
                    <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6">
                      Calculate Your <span className="text-blue-600">Property Tax</span> in Seconds.
                    </h1>
                    <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
                      Stop guessing your Real Property Tax (RPT). Get accurate calculations based on the latest Philippine LGU assessment levels and tax rates.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 mb-12">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                          <CheckCircle2 className="text-green-600 w-6 h-6" />
                        </div>
                        <span className="text-sm font-medium text-slate-700">100% Free to Use</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <TrendingUp className="text-blue-600 w-6 h-6" />
                        </div>
                        <span className="text-sm font-medium text-slate-700">Latest LGU Rates</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Right: Calculator Widget */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="bg-white rounded-3xl shadow-2xl shadow-blue-200/50 border border-slate-100 p-8 lg:p-10"
                  >
                    {/* Progress Indicator */}
                    <div className="flex items-center gap-4 mb-8">
                      {[1, 2, 3].map((s) => (
                        <div key={s} className="flex-1 flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                            currentStep === s 
                              ? 'bg-blue-600 text-white ring-4 ring-blue-100' 
                              : currentStep > s 
                                ? 'bg-green-500 text-white' 
                                : 'bg-slate-100 text-slate-400'
                          }`}>
                            {currentStep > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                          </div>
                          <div className={`hidden sm:block h-1 flex-1 rounded-full ${currentStep > s ? 'bg-green-500' : 'bg-slate-100'}`} />
                        </div>
                      ))}
                    </div>

                    <div className="space-y-6">
                      <AnimatePresence mode="wait">
                        {currentStep === 1 && (
                          <motion.div 
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                          >
                            {/* Idle Message Status */}
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50/50 text-blue-600 rounded-xl text-[10px] font-bold uppercase tracking-widest border border-blue-100/50 w-fit">
                              <span className="relative flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500"></span>
                              </span>
                              {idleMessage}
                            </div>

                            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-xl mb-6">
                              <div className="flex items-start gap-3">
                                <Info className="w-5 h-5 text-blue-500 mt-0.5" />
                                <p className="text-sm text-blue-700">
                                  <strong>Tip:</strong> You can find the <strong>Fair Market Value</strong> on your latest Tax Declaration document.
                                </p>
                              </div>
                            </div>

                            {/* Market Value Input */}
                            <div>
                              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                                Fair Market Value (PHP) <span className="text-red-500">*</span>
                              </label>
                              <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₱</span>
                                <input 
                                  type="text"
                                  placeholder="e.g. 5,000,000"
                                  className={`w-full pl-10 pr-4 py-4 bg-slate-50 border-2 rounded-2xl focus:border-blue-500 focus:ring-0 transition-all text-xl font-bold text-slate-800 ${
                                    error ? 'border-red-500 bg-red-50/30' : 'border-slate-100'
                                  }`}
                                  value={marketValue}
                                  onChange={(e) => {
                                    const val = e.target.value.replace(/[^0-9]/g, '');
                                    setMarketValue(val.replace(/\B(?=(\d{3})+(?!\d))/g, ","));
                                    if (val) setError(null);
                                  }}
                                />
                              </div>
                              {error && (
                                <motion.p 
                                  initial={{ opacity: 0, y: -5 }} 
                                  animate={{ opacity: 1, y: 0 }} 
                                  className="text-red-500 text-[10px] font-bold mt-1 uppercase tracking-wider"
                                >
                                  {error}
                                </motion.p>
                              )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                              {/* Property Kind Select */}
                              <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                                  Property Kind
                                </label>
                                <div className="relative">
                                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                  <select 
                                    className="w-full pl-12 pr-10 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl appearance-none focus:border-blue-500 transition-all font-semibold text-slate-700"
                                    value={propertyKind}
                                    onChange={(e) => setPropertyKind(e.target.value)}
                                  >
                                    {PROPERTY_KINDS.map(kind => (
                                      <option key={kind.id} value={kind.id}>{kind.name}</option>
                                    ))}
                                  </select>
                                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
                                </div>
                              </div>

                              {/* Property Type Select */}
                              <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                                  Classification
                                </label>
                                <div className="relative">
                                  <Info className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                  <select 
                                    className="w-full pl-12 pr-10 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl appearance-none focus:border-blue-500 transition-all font-semibold text-slate-700"
                                    value={propertyType}
                                    onChange={(e) => setPropertyType(e.target.value)}
                                  >
                                    {PROPERTY_TYPES.map(type => (
                                      <option key={type.id} value={type.id}>{type.name}</option>
                                    ))}
                                  </select>
                                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
                                </div>
                              </div>
                            </div>

                            {/* Location Select */}
                            <div>
                              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                                Location (LGU)
                              </label>
                              <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                <select 
                                  className="w-full pl-12 pr-10 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl appearance-none focus:border-blue-500 transition-all font-semibold text-slate-700"
                                  value={locationId}
                                  onChange={(e) => setLocationId(Number(e.target.value))}
                                >
                                  {LOCATIONS.map(loc => (
                                    <option key={loc.id} value={loc.id}>{loc.name}</option>
                                  ))}
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
                              </div>
                            </div>

                            <button 
                              onClick={() => {
                                if (!marketValue) {
                                  setError('Please enter the market value to continue.');
                                  return;
                                }
                                setError(null);
                                setCurrentStep(2);
                              }}
                              className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all flex items-center justify-center gap-2 group"
                            >
                              Next Step
                              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                          </motion.div>
                        )}

                        {currentStep === 2 && (
                          <motion.div 
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                          >
                            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-xl mb-6">
                              <div className="flex items-start gap-3">
                                <Info className="w-5 h-5 text-blue-500 mt-0.5" />
                                <p className="text-sm text-blue-700">
                                  <strong>Tip:</strong> Paying <strong>Early</strong> often grants you a discount of up to 20% depending on your LGU.
                                </p>
                              </div>
                            </div>

                            {/* Payment Type */}
                            <div className="bg-slate-50 p-6 rounded-2xl border-2 border-slate-100">
                              <label className="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">
                                Payment Type
                              </label>
                              <div className="grid grid-cols-2 gap-3 mb-4">
                                {(['annual', 'quarterly'] as const).map((type) => (
                                  <button 
                                    key={type}
                                    onClick={() => setPaymentType(type)}
                                    className={`py-3 px-2 rounded-xl border-2 font-bold text-xs transition-all uppercase ${
                                      paymentType === type 
                                        ? 'bg-slate-900 text-white border-slate-900'
                                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                                    }`}
                                  >
                                    {type}
                                  </button>
                                ))}
                              </div>

                              {paymentType === 'quarterly' && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 gap-4">
                                  <div>
                                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">From Quarter</label>
                                    <select 
                                      className="w-full px-3 py-2 bg-white border-2 border-slate-200 rounded-xl outline-none font-bold text-slate-700 text-sm"
                                      value={startQuarter}
                                      onChange={(e) => setStartQuarter(Number(e.target.value))}
                                    >
                                      {[1, 2, 3, 4].map(q => <option key={q} value={q}>{q}{q === 1 ? 'st' : q === 2 ? 'nd' : q === 3 ? 'rd' : 'th'} Qtr</option>)}
                                    </select>
                                  </div>
                                  <div>
                                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">To Quarter</label>
                                    <select 
                                      className="w-full px-3 py-2 bg-white border-2 border-slate-200 rounded-xl outline-none font-bold text-slate-700 text-sm"
                                      value={endQuarter}
                                      onChange={(e) => setEndQuarter(Math.max(startQuarter, Number(e.target.value)))}
                                    >
                                      {[1, 2, 3, 4].map(q => <option key={q} value={q} disabled={q < startQuarter}>{q}{q === 1 ? 'st' : q === 2 ? 'nd' : q === 3 ? 'rd' : 'th'} Qtr</option>)}
                                    </select>
                                  </div>
                                </motion.div>
                              )}
                            </div>

                            {/* Payment Timing */}
                            <div className="bg-slate-50 p-6 rounded-2xl border-2 border-slate-100">
                              <label className="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">
                                Payment Timing
                              </label>
                              <div className="grid grid-cols-3 gap-3">
                                {(['early', 'on-time', 'late'] as const).map((timing) => (
                                  <button 
                                    key={timing}
                                    onClick={() => setPaymentTiming(timing)}
                                    className={`py-3 px-2 rounded-xl border-2 font-bold text-xs transition-all uppercase ${
                                      paymentTiming === timing 
                                        ? (timing === 'early' ? 'bg-green-600 text-white border-green-600' : 
                                           timing === 'late' ? 'bg-red-600 text-white border-red-600' : 
                                           'bg-blue-600 text-white border-blue-600')
                                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                                    }`}
                                  >
                                    {timing.replace('-', ' ')}
                                  </button>
                                ))}
                              </div>

                              {paymentTiming === 'early' && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
                                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Discount Rate (%)</label>
                                  <input 
                                    type="number" 
                                    min="0"
                                    className="w-full px-4 py-2 bg-white border-2 border-slate-200 rounded-xl outline-none font-bold text-slate-700 focus:border-green-500 transition-all"
                                    value={discountRate}
                                    onChange={(e) => setDiscountRate(Math.max(0, Number(e.target.value)))}
                                  />
                                </motion.div>
                              )}

                              {paymentTiming === 'late' && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
                                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Months Delayed</label>
                                  <input 
                                    type="number" 
                                    min="0"
                                    className="w-full px-4 py-2 bg-white border-2 border-slate-200 rounded-xl outline-none font-bold text-slate-700 focus:border-red-500 transition-all"
                                    value={monthsDelayed}
                                    onChange={(e) => setMonthsDelayed(Math.max(0, Number(e.target.value)))}
                                  />
                                  <p className="text-[10px] text-slate-400 mt-1 font-medium italic">*2% penalty per month (max 72%)</p>
                                </motion.div>
                              )}
                            </div>

                            <div className="flex gap-4">
                              <button 
                                onClick={() => setCurrentStep(1)}
                                className="flex-1 bg-slate-100 text-slate-600 py-5 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-all"
                              >
                                Back
                              </button>
                              <button 
                                onClick={() => {
                                  setShowResults(true);
                                  setCurrentStep(3);
                                }}
                                className="flex-[2] bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all flex items-center justify-center gap-2 group"
                              >
                                Calculate Now
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                              </button>
                            </div>
                          </motion.div>
                        )}

                        {currentStep === 3 && results && (
                          <motion.div 
                            key="step3"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-6"
                          >
                            <div className="bg-slate-900 rounded-2xl p-8 shadow-xl shadow-slate-200 text-center">
                              <span className="block text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Net Tax Payable</span>
                              <span className="block text-5xl font-black text-white mb-2">{formatCurrency(results.totalTax)}</span>
                              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                <CheckCircle2 className="w-3 h-3" />
                                Calculation Complete
                              </div>
                            </div>

                            <div className="space-y-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                              <div className="flex justify-between text-sm">
                                <span className="text-slate-500 font-medium">Payment Period</span>
                                <span className="font-bold text-slate-700 uppercase">
                                  {paymentType === 'annual' ? 'Full Year (4 Qtrs)' : `${startQuarter}${startQuarter === 1 ? 'st' : startQuarter === 2 ? 'nd' : startQuarter === 3 ? 'rd' : 'th'} to ${endQuarter}${endQuarter === 1 ? 'st' : endQuarter === 2 ? 'nd' : endQuarter === 3 ? 'rd' : 'th'} Qtr`}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-slate-500 font-medium">Sub-total (Basic + SEF)</span>
                                <span className="font-bold text-slate-700">{formatCurrency(results.subTotal)}</span>
                              </div>
                              
                              {results.discount > 0 && (
                                <div className="flex justify-between text-sm text-green-600 font-bold">
                                  <span>Early Payment Discount</span>
                                  <span>- {formatCurrency(results.discount)}</span>
                                </div>
                              )}

                              {results.penalty > 0 && (
                                <div className="flex justify-between text-sm text-red-600 font-bold">
                                  <span>Late Payment Penalty</span>
                                  <span>+ {formatCurrency(results.penalty)}</span>
                                </div>
                              )}

                              <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-4">
                                <div className="text-[10px] text-slate-400 uppercase tracking-wider">
                                  <span className="block font-bold text-slate-500">Assessment Level</span>
                                  {results.level}%
                                </div>
                                <div className="text-[10px] text-slate-400 uppercase tracking-wider text-right">
                                  <span className="block font-bold text-slate-500">Assessed Value</span>
                                  {formatCurrency(results.assessedValue)}
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-col gap-3">
                              <button 
                                onClick={() => setIsModalOpen(true)}
                                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
                              >
                                <Download className="w-5 h-5" />
                                Download Full Breakdown PDF
                              </button>
                              <button 
                                onClick={() => {
                                  setCurrentStep(1);
                                  setShowResults(false);
                                }}
                                className="w-full text-slate-500 text-sm font-bold uppercase tracking-widest hover:text-blue-600 transition-colors py-2"
                              >
                                Start New Calculation
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <p className="text-center text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                        Step {currentStep} of 3
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* --- Trust Section --- */}
            <section className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Property Owners Trust Us</h2>
                  <p className="text-slate-500 max-w-2xl mx-auto">We combine data from all 146 Philippine cities to give you the most accurate estimates possible.</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-10">
                  {[
                    { 
                      icon: ShieldCheck, 
                      title: 'Data Accuracy', 
                      desc: 'Our database is manually updated every quarter to reflect the latest LGU ordinances.' 
                    },
                    { 
                      icon: FileText, 
                      title: 'Full Breakdown', 
                      desc: 'We don\'t just give you a number. We show you the fair market value vs assessed value.' 
                    },
                    { 
                      icon: Mail, 
                      title: 'Expert Support', 
                      desc: 'Need help with tax declarations? Our network of real estate experts is here for you.' 
                    }
                  ].map((feature, i) => (
                    <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-all">
                      <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
                        <feature.icon className="text-white w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === 'how-it-works' && <HowItWorks />}
        {activeTab === 'lgu-rates' && <LGURates />}
        {activeTab === 'blog' && <Blog />}
      </main>

      {/* --- Lead Capture Modal --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-md p-10 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-blue-600" />
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText className="text-blue-600 w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Get Your Full Report</h3>
                <p className="text-slate-500 text-sm">We'll send a detailed PDF breakdown of your property tax calculation to your email. (Optional)</p>
              </div>

              <div className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button 
                  className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                  onClick={() => {
                    if (email) {
                      alert(`Report sent to ${email}!`);
                    } else {
                      alert('Downloading report directly...');
                    }
                    setIsModalOpen(false);
                  }}
                >
                  {email ? 'Send My Report' : 'Download Directly'}
                </button>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="w-full text-slate-400 text-xs font-bold uppercase tracking-widest hover:text-slate-600 transition-colors"
                >
                  Maybe Later
                </button>
                <p className="text-[10px] text-center text-slate-400 uppercase tracking-widest font-bold">
                  No Spam. Just Value.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- Footer --- */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Calculator className="text-blue-500 w-6 h-6" />
            <span className="font-bold text-xl text-white">TaxCalcPH</span>
          </div>
          <p className="text-sm mb-8">The Philippines' #1 Real Property Tax Resource.</p>
          <div className="flex justify-center gap-6 text-xs uppercase tracking-widest font-bold mb-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-[10px] opacity-50">© 2024 TaxCalcPH. All rights reserved. Not affiliated with any government agency.</p>
        </div>
      </footer>
    </div>
  );
}
