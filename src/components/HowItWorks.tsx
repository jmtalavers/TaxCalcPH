import React from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Table, 
  TrendingUp, 
  BookOpen, 
  Info 
} from 'lucide-react';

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

export default HowItWorks;
