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
  AlertCircle,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import HowItWorks from './components/HowItWorks';
import LGURates from './components/LGURates';
import Blog from './components/Blog';
import AdminPanel from './components/AdminPanel';
import { PROPERTY_KINDS, PROPERTY_TYPES } from './constants';
import { getAssessmentLevel, roundToNearestTen } from './utils/taxCalculations';
import { generatePDF as downloadPDF } from './utils/pdfGenerator';
import { api } from './services/api';

interface Location {
  id: string;
  name: string;
  rate: number;
  type: string;
}

export default function App() {
  const [marketValue, setMarketValue] = useState<string>('');
  const [locationId, setLocationId] = useState<string>('');
  const [locations, setLocations] = useState<Location[]>([]);
  const [loadingLocations, setLoadingLocations] = useState(true);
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
  const [activeTab, setActiveTab] = useState<'calculator' | 'how-it-works' | 'lgu-rates' | 'blog' | 'admin'>('calculator');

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
    const fetchLocations = async () => {
      try {
        const fetched = await api.getLocations();
        setLocations(fetched);
        if (fetched.length > 0 && !locationId) {
          setLocationId(fetched[0].id);
        }
      } catch (error) {
        console.error('Failed to fetch locations:', error);
      } finally {
        setLoadingLocations(false);
      }
    };
    fetchLocations();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomMessage = IDLE_MESSAGES[Math.floor(Math.random() * IDLE_MESSAGES.length)];
      setIdleMessage(randomMessage);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // --- Calculation Logic ---
  const results = useMemo(() => {
    const value = parseFloat(marketValue.replace(/,/g, '')) || 0;
    const location = locations.find(l => l.id === locationId);
    
    if (!location || value <= 0) return null;

    const level = getAssessmentLevel(propertyKind, propertyType, value, location);
    const assessedValue = roundToNearestTen(value * (level / 100));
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

  const handleGeneratePDF = () => {
    if (!results) return;
    const location = locations.find(l => l.id === locationId);
    downloadPDF(
      {
        locationName: location?.name || 'Property',
        propertyKind,
        propertyType,
        marketValue
      },
      results
    );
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
            <button 
              onClick={() => setActiveTab('admin')}
              className={`transition-colors ${activeTab === 'admin' ? 'text-blue-600 font-bold' : 'hover:text-blue-600'}`}
            >
              Admin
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
                                  onChange={(e) => setLocationId(e.target.value)}
                                  disabled={loadingLocations}
                                >
                                  {loadingLocations ? (
                                    <option>Loading locations...</option>
                                  ) : (
                                    locations.map(loc => (
                                      <option key={loc.id} value={loc.id}>{loc.name} ({loc.type})</option>
                                    ))
                                  )}
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
                              </div>
                            </div>

                            <button 
                              onClick={() => {
                                const val = parseFloat(marketValue.replace(/,/g, '')) || 0;
                                if (val <= 0) {
                                  setError('Please enter a valid market value greater than 0.');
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
                                <div className="flex justify-between text-sm text-blue-600 font-bold">
                                  <span>Early Payment Discount</span>
                                  <span>{formatCurrency(results.discount)}</span>
                                </div>
                              )}

                              {results.penalty > 0 && (
                                <div className="flex justify-between text-sm text-red-600 font-bold">
                                  <span>Late Payment Penalty</span>
                                  <span>{formatCurrency(results.penalty)}</span>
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

                        {currentStep === 3 && !results && (
                          <motion.div 
                            key="step3-error"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-red-50 p-8 rounded-2xl text-center border border-red-100"
                          >
                            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-red-900 mb-2">Calculation Error</h3>
                            <p className="text-red-600 mb-6">We couldn't calculate your tax. Please ensure the market value is greater than zero.</p>
                            <button 
                              onClick={() => {
                                setCurrentStep(1);
                                setError('Please enter a valid market value.');
                              }}
                              className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition-all"
                            >
                              Go Back to Step 1
                            </button>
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
        {activeTab === 'admin' && <AdminPanel />}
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
                    handleGeneratePDF();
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
            <span className="font-bold text-xl text-white">HYC-TaxCalcPH</span>
          </div>
          <p className="text-sm mb-8">The Philippines' #1 Real Property Tax Resource.</p>
          <div className="flex justify-center gap-6 text-xs uppercase tracking-widest font-bold mb-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-[10px] opacity-50">© 2024 TaxCalcPH. All rights reserved. Not affiliated with any government agency.</p>
          <p className="text-[10px] opacity-50">Developed by Horhe</p>
        </div>
      </footer>
    </div>
  );
}
