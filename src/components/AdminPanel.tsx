import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Edit2, 
  Save, 
  X, 
  LayoutDashboard, 
  FileText, 
  Table, 
  LogOut,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  MapPin,
  Users,
  UserPlus,
  Shield,
  Upload,
  Loader2
} from 'lucide-react';
import { PROPERTY_KINDS, PROPERTY_TYPES } from '../constants';
import { api } from '../services/api';

interface User {
  id?: string;
  uid: string;
  email: string;
  role: 'admin' | 'user';
  displayName: string;
  password?: string;
  created_at?: string;
}

interface BlogPost {
  id?: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  date: string;
  author: string;
  isFeatured?: boolean;
}

interface LGURate {
  id?: string;
  type: string;
  basic: string;
  sef: string;
  total: string;
  examples: string;
}

interface Location {
  id?: string;
  name: string;
  rate: number;
  type: 'City' | 'Province';
  assessmentLevels?: {
    [kind: string]: {
      [type: string]: number;
    };
  };
}

const AdminPanel = () => {
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState<'posts' | 'rates' | 'locations' | 'users'>('posts');
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [rates, setRates] = useState<LGURate[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [editingRate, setEditingRate] = useState<LGURate | null>(null);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editingBuildingRanges, setEditingBuildingRanges] = useState<{ kind: string, type: string } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ id: string, type: 'post' | 'rate' | 'location' | 'user' } | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      setIsAdmin(parsed.role === 'admin');
    }
  }, []);

  useEffect(() => {
    if (!isAdmin) return;

    const fetchData = async () => {
      try {
        const [postsData, ratesData, locationsData, usersData] = await Promise.all([
          api.getPosts(),
          api.getRates(),
          api.getLocations(),
          api.getUsers()
        ]);
        setPosts(postsData);
        setRates(ratesData);
        setLocations(locationsData);
        setUsers(usersData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, [isAdmin]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!loginEmail || !loginPassword) {
      showMessage('error', 'Please enter both email and password');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(loginEmail)) {
      showMessage('error', 'Please enter a valid email address');
      return;
    }

    if (loginPassword.length < 6) {
      showMessage('error', 'Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    try {
      const { token, user: userData } = await api.login({ email: loginEmail, password: loginPassword });
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      setIsAdmin(userData.role === 'admin');
      showMessage('success', 'Logged in successfully');
    } catch (error: any) {
      showMessage('error', error.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAdmin(false);
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const savePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;

    try {
      if (editingPost.id) {
        const { id, ...data } = editingPost;
        await api.updatePost(id, data);
        showMessage('success', 'Post updated successfully');
      } else {
        await api.createPost(editingPost);
        showMessage('success', 'Post added successfully');
      }
      setEditingPost(null);
      setIsAdding(false);
      // Refresh posts
      const updatedPosts = await api.getPosts();
      setPosts(updatedPosts);
    } catch (error: any) {
      showMessage('error', error.message || 'Failed to save post');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingPost) return;

    const formData = new FormData();
    formData.append('image', file);

    setIsUploading(true);
    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Upload failed');

      const data = await response.json();
      setEditingPost({ ...editingPost, image: data.url });
      showMessage('success', 'Image uploaded successfully');
    } catch (error) {
      showMessage('error', 'Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  };

  const deletePost = async (id: string) => {
    try {
      await api.deletePost(id);
      showMessage('success', 'Post deleted successfully');
      setPosts(posts.filter(p => p.id !== id));
    } catch (error: any) {
      showMessage('error', error.message || 'Failed to delete post');
    }
  };

  const saveRate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRate) return;

    try {
      if (editingRate.id) {
        const { id, ...data } = editingRate;
        await api.updateRate(id, data);
        showMessage('success', 'Rate updated successfully');
      } else {
        await api.createRate(editingRate);
        showMessage('success', 'Rate added successfully');
      }
      setEditingRate(null);
      setIsAdding(false);
      // Refresh rates
      const updatedRates = await api.getRates();
      setRates(updatedRates);
    } catch (error: any) {
      showMessage('error', error.message || 'Failed to save rate');
    }
  };

  const deleteRate = async (id: string) => {
    try {
      await api.deleteRate(id);
      showMessage('success', 'Rate deleted successfully');
      setRates(rates.filter(r => r.id !== id));
    } catch (error: any) {
      showMessage('error', error.message || 'Failed to delete rate');
    }
  };

  const saveLocation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLocation) return;

    try {
      // Sort building ranges by max value
      const dataToSave = { ...editingLocation };
      if (dataToSave.assessmentLevels?.building) {
        Object.keys(dataToSave.assessmentLevels.building).forEach(type => {
          const val = dataToSave.assessmentLevels!.building[type];
          if (Array.isArray(val)) {
            dataToSave.assessmentLevels!.building[type] = [...val].sort((a, b) => a.max - b.max);
          }
        });
      }

      if (editingLocation.id) {
        const { id, ...data } = dataToSave;
        await api.updateLocation(id, data);
        showMessage('success', 'Location updated successfully');
      } else {
        await api.createLocation(dataToSave);
        showMessage('success', 'Location added successfully');
      }
      setEditingLocation(null);
      setIsAdding(false);
      // Refresh locations
      const updatedLocations = await api.getLocations();
      setLocations(updatedLocations);
    } catch (error: any) {
      showMessage('error', error.message || 'Failed to save location');
    }
  };

  const deleteLocation = async (id: string) => {
    try {
      await api.deleteLocation(id);
      showMessage('success', 'Location deleted successfully');
      setLocations(locations.filter(l => l.id !== id));
    } catch (error: any) {
      showMessage('error', error.message || 'Failed to delete location');
    }
  };

  const saveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    try {
      if (editingUser.id) {
        const { id, ...data } = editingUser;
        await api.updateUser(id, data);
        showMessage('success', 'User updated successfully');
      } else {
        if (!editingUser.password) {
          showMessage('error', 'Password is required for new users');
          return;
        }
        await api.createUser(editingUser);
        showMessage('success', 'User created successfully');
      }
      setEditingUser(null);
      setIsAdding(false);
      // Refresh users
      const updatedUsers = await api.getUsers();
      setUsers(updatedUsers);
    } catch (error: any) {
      showMessage('error', error.message || 'Failed to save user');
    }
  };

  const deleteUser = async (id: string) => {
    try {
      await api.deleteUser(id);
      showMessage('success', 'User deleted successfully');
      setUsers(users.filter(u => u.id !== id));
    } catch (error: any) {
      showMessage('error', error.message || 'Failed to delete user');
    }
  };

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[600px] p-8">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 text-center max-w-md w-full">
          <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-blue-200">
            <LayoutDashboard className="text-white w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">Admin Access</h2>
          <p className="text-slate-500 mb-8">Please sign in with your administrator account to manage the HYC-TaxCalcPH content.</p>
          
          <AnimatePresence mode="wait">
            {message && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`mb-8 p-4 rounded-2xl flex items-center gap-3 font-bold ${message.type === 'success' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'}`}
              >
                {message.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                {message.text}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2 text-left">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Email</label>
              <input 
                type="email" 
                required
                value={loginEmail}
                onChange={e => setLoginEmail(e.target.value)}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                placeholder="admin@example.com"
              />
            </div>
            <div className="space-y-2 text-left">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Password</label>
              <input 
                type="password" 
                required
                value={loginPassword}
                onChange={e => setLoginPassword(e.target.value)}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <button 
              type="submit"
              disabled={isLoading}
              className={`w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-3 mt-4 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[600px] p-8">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 text-center max-w-md w-full">
          <div className="w-20 h-20 bg-red-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-red-200">
            <AlertCircle className="text-white w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">Access Denied</h2>
          <p className="text-slate-500 mb-8">Your account does not have administrator privileges. Please contact the system owner.</p>
          
          <AnimatePresence mode="wait">
            {message && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`mb-8 p-4 rounded-2xl flex items-center gap-3 font-bold ${message.type === 'success' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'}`}
              >
                {message.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                {message.text}
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            onClick={handleLogout}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto py-12 px-4"
    >
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 mb-2">CMS Dashboard</h2>
          <p className="text-slate-500">Welcome back, <span className="text-blue-600 font-bold">{user.displayName}</span></p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleLogout}
            className="bg-slate-100 text-slate-600 px-6 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center gap-2"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </div>

      <div className="flex gap-2 mb-8 bg-slate-100 p-2 rounded-3xl w-fit">
        <button 
          onClick={() => setActiveTab('posts')}
          className={`px-8 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 ${activeTab === 'posts' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <FileText className="w-5 h-5" />
          Blog Posts
        </button>
        <button 
          onClick={() => setActiveTab('rates')}
          className={`px-8 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 ${activeTab === 'rates' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Table className="w-5 h-5" />
          LGU Rates
        </button>
        <button 
          onClick={() => setActiveTab('locations')}
          className={`px-8 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 ${activeTab === 'locations' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <MapPin className="w-5 h-5" />
          Locations
        </button>
        <button 
          onClick={() => setActiveTab('users')}
          className={`px-8 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 ${activeTab === 'users' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Users className="w-5 h-5" />
          Users
        </button>
      </div>

      <AnimatePresence mode="wait">
        {message && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`mb-8 p-4 rounded-2xl flex items-center gap-3 font-bold ${message.type === 'success' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'}`}
          >
            {message.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            {message.text}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-2xl font-bold text-slate-900">
            {activeTab === 'posts' ? 'Manage Blog Posts' : activeTab === 'rates' ? 'Manage LGU Rates' : activeTab === 'locations' ? 'Manage Locations' : 'Manage Users'}
          </h3>
          <button 
            onClick={() => {
              setIsAdding(true);
              if (activeTab === 'posts') {
                setEditingPost({ title: '', excerpt: '', content: '', category: '', image: '', date: new Date().toISOString().split('T')[0], author: user.displayName || 'Admin' });
              } else if (activeTab === 'rates') {
                setEditingRate({ type: '', basic: '', sef: '', total: '', examples: '' });
              } else if (activeTab === 'locations') {
                setEditingLocation({ name: '', rate: 2.0, type: 'City', assessmentLevels: {} });
              } else {
                setEditingUser({ uid: '', email: '', role: 'admin', displayName: '' });
              }
            }}
            className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-200"
          >
            <Plus className="w-5 h-5" />
            Add New
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'posts' ? (
            <div className="grid gap-4">
              {posts.map(post => (
                <div key={post.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-blue-200 transition-all group">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1 block">{post.category}</span>
                      <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{post.title}</h4>
                      <p className="text-slate-500 text-xs">{post.date} • By {post.author}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setEditingPost(post)}
                      className="p-3 bg-white text-slate-600 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all border border-slate-100"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => setConfirmDelete({ id: post.id!, type: 'post' })}
                      className="p-3 bg-white text-slate-600 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all border border-slate-100"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : activeTab === 'rates' ? (
            <div className="grid gap-4">
              {rates.map(rate => (
                <div key={rate.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-blue-200 transition-all group">
                  <div>
                    <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{rate.type}</h4>
                    <p className="text-slate-500 text-xs">Total: <span className="font-bold text-blue-600">{rate.total}</span> • {rate.examples}</p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setEditingRate(rate)}
                      className="p-3 bg-white text-slate-600 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all border border-slate-100"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => setConfirmDelete({ id: rate.id!, type: 'rate' })}
                      className="p-3 bg-white text-slate-600 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all border border-slate-100"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : activeTab === 'locations' ? (
            <div className="grid gap-4">
              {locations.map(loc => (
                <div key={loc.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-blue-200 transition-all group">
                  <div>
                    <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{loc.name}</h4>
                    <p className="text-slate-500 text-xs">Type: <span className="font-bold">{loc.type}</span> • Rate: <span className="font-bold text-blue-600">{loc.rate}%</span></p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setEditingLocation(loc)}
                      className="p-3 bg-white text-slate-600 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all border border-slate-100"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => setConfirmDelete({ id: loc.id!, type: 'location' })}
                      className="p-3 bg-white text-slate-600 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all border border-slate-100"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-4">
              {users.map(u => (
                <div key={u.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-blue-200 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-all shadow-sm">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{u.displayName || 'No Name'}</h4>
                      <p className="text-slate-500 text-xs">{u.email} • <span className={`font-bold ${u.role === 'admin' ? 'text-purple-600' : 'text-slate-600'}`}>{u.role.toUpperCase()}</span></p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        setEditingUser(u);
                        setIsAdding(true);
                      }}
                      className="p-3 bg-white text-slate-600 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all border border-slate-100"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => setConfirmDelete({ id: u.id!, type: 'user' })}
                      className="p-3 bg-white text-slate-600 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all border border-slate-100"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit Post Modal */}
      <AnimatePresence>
        {editingPost && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingPost(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-slate-900">{editingPost.id ? 'Edit Post' : 'Add New Post'}</h3>
                <button onClick={() => setEditingPost(null)} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              <form onSubmit={savePost} className="p-8 max-h-[70vh] overflow-y-auto space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Title</label>
                    <input 
                      required
                      type="text" 
                      value={editingPost.title}
                      onChange={e => setEditingPost({...editingPost, title: e.target.value})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Category</label>
                    <input 
                      required
                      type="text" 
                      value={editingPost.category}
                      onChange={e => setEditingPost({...editingPost, category: e.target.value})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Excerpt</label>
                  <textarea 
                    required
                    rows={2}
                    value={editingPost.excerpt}
                    onChange={e => setEditingPost({...editingPost, excerpt: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all resize-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Content</label>
                  <textarea 
                    required
                    rows={6}
                    value={editingPost.content}
                    onChange={e => setEditingPost({...editingPost, content: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Image URL or Upload</label>
                    <div className="flex gap-2">
                      <input 
                        required
                        type="text" 
                        placeholder="https://..."
                        value={editingPost.image}
                        onChange={e => setEditingPost({...editingPost, image: e.target.value})}
                        className="flex-1 p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                      />
                      <label className="cursor-pointer bg-slate-100 p-4 rounded-2xl hover:bg-slate-200 transition-all flex items-center justify-center min-w-[56px]">
                        {isUploading ? (
                          <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                        ) : (
                          <Upload className="w-5 h-5 text-slate-600" />
                        )}
                        <input 
                          type="file" 
                          className="hidden" 
                          accept="image/*"
                          onChange={handleImageUpload}
                          disabled={isUploading}
                        />
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Date</label>
                    <input 
                      required
                      type="date" 
                      value={editingPost.date}
                      onChange={e => setEditingPost({...editingPost, date: e.target.value})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setEditingPost(null)}
                    className="px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
                  >
                    <Save className="w-5 h-5" />
                    Save Post
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Rate Modal */}
      <AnimatePresence>
        {editingRate && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingRate(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-slate-900">{editingRate.id ? 'Edit Rate' : 'Add New Rate'}</h3>
                <button onClick={() => setEditingRate(null)} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              <form onSubmit={saveRate} className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Location Type</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. Metro Manila Cities"
                    value={editingRate.type}
                    onChange={e => setEditingRate({...editingRate, type: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Basic</label>
                    <input 
                      required
                      type="text" 
                      placeholder="2.0%"
                      value={editingRate.basic}
                      onChange={e => setEditingRate({...editingRate, basic: e.target.value})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">SEF</label>
                    <input 
                      required
                      type="text" 
                      placeholder="1.0%"
                      value={editingRate.sef}
                      onChange={e => setEditingRate({...editingRate, sef: e.target.value})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Total</label>
                    <input 
                      required
                      type="text" 
                      placeholder="3.0%"
                      value={editingRate.total}
                      onChange={e => setEditingRate({...editingRate, total: e.target.value})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Examples</label>
                  <textarea 
                    required
                    rows={2}
                    placeholder="e.g. Quezon City, Makati, Manila"
                    value={editingRate.examples}
                    onChange={e => setEditingRate({...editingRate, examples: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all resize-none"
                  />
                </div>
                <div className="flex justify-end gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setEditingRate(null)}
                    className="px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
                  >
                    <Save className="w-5 h-5" />
                    Save Rate
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Location Modal */}
      <AnimatePresence>
        {editingLocation && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingLocation(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-slate-900">{editingLocation.id ? 'Edit Location' : 'Add New Location'}</h3>
                <button onClick={() => setEditingLocation(null)} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              <form onSubmit={saveLocation} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Location Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. Quezon City"
                    value={editingLocation.name}
                    onChange={e => setEditingLocation({...editingLocation, name: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Tax Rate (%)</label>
                    <input 
                      required
                      type="number" 
                      step="0.1"
                      placeholder="2.0"
                      value={editingLocation.rate}
                      onChange={e => setEditingLocation({...editingLocation, rate: parseFloat(e.target.value)})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Type</label>
                    <select 
                      required
                      value={editingLocation.type}
                      onChange={e => setEditingLocation({...editingLocation, type: e.target.value as 'City' | 'Province'})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                    >
                      <option value="City">City</option>
                      <option value="Province">Province</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Assessment Levels (%)</h4>
                  <p className="text-xs text-slate-500">Override default assessment levels for this LGU. Leave empty to use defaults.</p>
                  
                  <div className="grid gap-6">
                    {PROPERTY_KINDS.map(kind => (
                      <div key={kind.id} className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <label className="text-xs font-black text-blue-600 uppercase tracking-widest">{kind.name}</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {PROPERTY_TYPES.map(type => (
                            <div key={type.id} className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-400 uppercase">{type.name}</label>
                              {kind.id === 'building' ? (
                                <button
                                  type="button"
                                  onClick={() => setEditingBuildingRanges({ kind: kind.id, type: type.id })}
                                  className="w-full p-2 bg-white border border-slate-100 rounded-xl hover:border-blue-500 transition-all text-[10px] font-bold text-blue-600 flex items-center justify-center gap-1"
                                >
                                  {Array.isArray(editingLocation.assessmentLevels?.[kind.id]?.[type.id]) 
                                    ? `${(editingLocation.assessmentLevels?.[kind.id]?.[type.id] as any[]).length} Ranges`
                                    : 'Set Ranges'}
                                </button>
                              ) : (
                                <input 
                                  type="number" 
                                  placeholder="Default"
                                  value={(editingLocation.assessmentLevels?.[kind.id]?.[type.id] as number) || ''}
                                  onChange={e => {
                                    const val = e.target.value === '' ? undefined : parseFloat(e.target.value);
                                    const newLevels = { ...(editingLocation.assessmentLevels || {}) };
                                    if (!newLevels[kind.id]) newLevels[kind.id] = {};
                                    if (val === undefined) {
                                      delete newLevels[kind.id][type.id];
                                    } else {
                                      newLevels[kind.id][type.id] = val;
                                    }
                                    setEditingLocation({ ...editingLocation, assessmentLevels: newLevels });
                                  }}
                                  className="w-full p-2 bg-white border border-slate-100 rounded-xl focus:border-blue-500 outline-none transition-all text-sm"
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setEditingLocation(null)}
                    className="px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
                  >
                    <Save className="w-5 h-5" />
                    Save Location
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Building Range Modal */}
      <AnimatePresence>
        {editingBuildingRanges && editingLocation && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingBuildingRanges(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-lg rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Building Ranges</h3>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">
                    {PROPERTY_TYPES.find(t => t.id === editingBuildingRanges.type)?.name} Classification
                  </p>
                </div>
                <button onClick={() => setEditingBuildingRanges(null)} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              
              <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                <div className="space-y-4">
                  {(Array.isArray(editingLocation.assessmentLevels?.[editingBuildingRanges.kind]?.[editingBuildingRanges.type]) 
                    ? (editingLocation.assessmentLevels?.[editingBuildingRanges.kind]?.[editingBuildingRanges.type] as any[])
                    : []
                  ).map((range, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <div className="flex-1 space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase">Up to Market Value</label>
                        <input 
                          type="number"
                          value={range.max}
                          onChange={e => {
                            const newLevels = { ...editingLocation.assessmentLevels };
                            const ranges = [...(newLevels[editingBuildingRanges.kind][editingBuildingRanges.type] as any[])];
                            ranges[idx] = { ...ranges[idx], max: parseFloat(e.target.value) };
                            newLevels[editingBuildingRanges.kind][editingBuildingRanges.type] = ranges;
                            setEditingLocation({ ...editingLocation, assessmentLevels: newLevels });
                          }}
                          className="w-full p-2 bg-white border border-slate-100 rounded-xl outline-none focus:border-blue-500 transition-all font-bold"
                        />
                      </div>
                      <div className="flex-1 space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase">Level (%)</label>
                        <input 
                          type="number"
                          value={range.level}
                          onChange={e => {
                            const newLevels = { ...editingLocation.assessmentLevels };
                            const ranges = [...(newLevels[editingBuildingRanges.kind][editingBuildingRanges.type] as any[])];
                            ranges[idx] = { ...ranges[idx], level: parseFloat(e.target.value) };
                            newLevels[editingBuildingRanges.kind][editingBuildingRanges.type] = ranges;
                            setEditingLocation({ ...editingLocation, assessmentLevels: newLevels });
                          }}
                          className="w-full p-2 bg-white border border-slate-100 rounded-xl outline-none focus:border-blue-500 transition-all font-bold"
                        />
                      </div>
                      <button 
                        onClick={() => {
                          const newLevels = { ...editingLocation.assessmentLevels };
                          const ranges = (newLevels[editingBuildingRanges.kind][editingBuildingRanges.type] as any[]).filter((_, i) => i !== idx);
                          newLevels[editingBuildingRanges.kind][editingBuildingRanges.type] = ranges;
                          setEditingLocation({ ...editingLocation, assessmentLevels: newLevels });
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all mt-4"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  
                  <button 
                    onClick={() => {
                      const newLevels = { ...(editingLocation.assessmentLevels || {}) };
                      if (!newLevels[editingBuildingRanges.kind]) newLevels[editingBuildingRanges.kind] = {};
                      const current = Array.isArray(newLevels[editingBuildingRanges.kind][editingBuildingRanges.type]) 
                        ? (newLevels[editingBuildingRanges.kind][editingBuildingRanges.type] as any[])
                        : [];
                      newLevels[editingBuildingRanges.kind][editingBuildingRanges.type] = [...current, { max: 1000000, level: 0 }];
                      setEditingLocation({ ...editingLocation, assessmentLevels: newLevels });
                    }}
                    className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold hover:border-blue-500 hover:text-blue-500 transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Add Range
                  </button>
                </div>
              </div>
              
              <div className="p-8 border-t border-slate-50 flex justify-end">
                <button 
                  onClick={() => setEditingBuildingRanges(null)}
                  className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit User Modal */}
      <AnimatePresence>
        {isAdding && editingUser && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsAdding(false);
                setEditingUser(null);
              }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-slate-900">{editingUser.id ? 'Edit User' : 'Add New User'}</h3>
                <button 
                  onClick={() => {
                    setIsAdding(false);
                    setEditingUser(null);
                  }} 
                  className="p-2 hover:bg-slate-100 rounded-full transition-all"
                >
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              <form onSubmit={saveUser} className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Display Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe"
                    value={editingUser.displayName}
                    onChange={e => setEditingUser({...editingUser, displayName: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="john@example.com"
                    value={editingUser.email}
                    onChange={e => setEditingUser({...editingUser, email: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Role</label>
                    <select 
                      required
                      value={editingUser.role}
                      onChange={e => setEditingUser({...editingUser, role: e.target.value as 'admin' | 'user'})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                    >
                      <option value="admin">Admin</option>
                      <option value="user">User</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Password</label>
                    <input 
                      required={!editingUser.id}
                      type="password" 
                      placeholder={editingUser.id ? "Leave blank to keep" : "••••••••"}
                      value={editingUser.password || ''}
                      onChange={e => setEditingUser({...editingUser, password: e.target.value})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => {
                      setIsAdding(false);
                      setEditingUser(null);
                    }}
                    className="px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
                  >
                    <Save className="w-5 h-5" />
                    {editingUser.id ? 'Update User' : 'Create User'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmDelete && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmDelete(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-sm rounded-[3rem] shadow-2xl p-8 text-center"
            >
              <div className="w-20 h-20 bg-red-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Trash2 className="text-red-600 w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Are you sure?</h3>
              <p className="text-slate-500 mb-8">This action cannot be undone. This {confirmDelete.type} will be permanently removed.</p>
              <div className="flex gap-4">
                <button 
                  onClick={() => setConfirmDelete(null)}
                  className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    if (confirmDelete.type === 'post') deletePost(confirmDelete.id);
                    else if (confirmDelete.type === 'rate') deleteRate(confirmDelete.id);
                    else if (confirmDelete.type === 'location') deleteLocation(confirmDelete.id);
                    else if (confirmDelete.type === 'user') deleteUser(confirmDelete.id);
                    setConfirmDelete(null);
                  }}
                  className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AdminPanel;
