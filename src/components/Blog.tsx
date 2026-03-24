import React from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  ChevronRight, 
  ArrowRight 
} from 'lucide-react';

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

export default Blog;
