import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  ChevronRight, 
  ArrowRight,
  Loader2
} from 'lucide-react';
import { api } from '../services/api';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  date: string;
  author: string;
  isFeatured?: boolean;
}

const Blog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const fetchedPosts = await api.getPosts();
        setPosts(fetchedPosts);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
      </div>
    );
  }

  const featuredPost = posts.find(p => p.isFeatured) || posts[0];
  const otherPosts = posts.filter(p => p.id !== (featuredPost?.id));

  return (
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
      {featuredPost && (
        <div className="mb-16">
          <div className="group bg-slate-900 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row items-center cursor-pointer hover:shadow-2xl transition-all">
            <div className="lg:w-1/2 h-80 lg:h-[500px] overflow-hidden">
              <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
            </div>
            <div className="lg:w-1/2 p-12 lg:p-16">
              <span className="inline-block bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-6">Featured Article</span>
              <h3 className="text-3xl lg:text-4xl font-black text-white mb-6 leading-tight group-hover:text-blue-400 transition-colors">{featuredPost.title}</h3>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">{featuredPost.excerpt}</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
                  <FileText className="text-blue-400 w-6 h-6" />
                </div>
                <div>
                  <span className="block text-white font-bold">{featuredPost.author}</span>
                  <span className="text-slate-500 text-xs uppercase tracking-widest font-bold">{featuredPost.date}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-8">
        {otherPosts.map((post) => (
          <div key={post.id} className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer">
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
      
      {posts.length === 0 && (
        <div className="text-center py-20 bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
          <p className="text-slate-400 font-medium">No blog posts found. Check back later!</p>
        </div>
      )}
    </motion.div>
  );
};

export default Blog;
