import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  Mail, 
  Phone, 
  Sparkles, 
  Crown, 
  ShieldCheck, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const AuthPage: React.FC = () => {
  const { login, register, setCurrentPage, showToast } = useShop();
  
  const [tab, setTab] = useState<'login' | 'register'>('login');
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState('afzaalrajput54@gmail.com');
  const [loginPassword, setLoginPassword] = useState('••••••••');
  
  // Register fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) {
      showToast('Please enter your email or mobile', 'warning');
      return;
    }
    login(loginEmail, 'Muhammad Afzaal Rajput', '+92 300 8492019');
    setCurrentPage('dashboard');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPhone) {
      showToast('Please fill all registration fields', 'warning');
      return;
    }
    register(regName, regEmail, regPhone);
    setCurrentPage('dashboard');
  };

  const handleQuickDemoLogin = () => {
    login('afzaalrajput54@gmail.com', 'Muhammad Afzaal Rajput', '+92 300 8492019');
    setCurrentPage('dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Side: Brand Heritage & Benefits */}
        <div className="bg-gradient-to-br from-[#071530] via-[#0B1B3D] to-[#071530] p-8 sm:p-10 text-white flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/80 border border-amber-400/30 text-amber-300 text-[10px] font-bold uppercase tracking-widest">
              <Crown className="w-3.5 h-3.5" />
              <span>THE ARISTOCRAT PRIVILEGE</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Join the Afzaal Rajput Haute Couture Circle
            </h2>

            <p className="text-xs text-slate-300 leading-relaxed">
              Create an atelier client profile to save your custom body measurements, track bespoke bridal & formal orders, and receive private collection invitations.
            </p>

            <ul className="space-y-2.5 pt-2 text-xs text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Save your custom bespoke measurements once for 1-click orders</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Real-time TCS & Leopard Express tracking dashboard</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Complimentary lifetime alteration card at flagship boutiques</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Early access to limited edition Eid & Winter Velvet drops</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-blue-900/80 flex items-center gap-3 text-[11px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>256-bit encrypted patron data privacy</span>
          </div>
        </div>

        {/* Right Side: Login / Register Form */}
        <div className="p-8 sm:p-10 flex flex-col justify-between space-y-6">
          
          <div>
            {/* Tabs */}
            <div className="flex border-b border-slate-200 mb-6">
              <button
                onClick={() => setTab('login')}
                className={`flex-1 pb-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                  tab === 'login'
                    ? 'text-blue-900 border-b-2 border-blue-900 font-black'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setTab('register')}
                className={`flex-1 pb-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                  tab === 'register'
                    ? 'text-blue-900 border-b-2 border-blue-900 font-black'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Login Form */}
            {tab === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Email or Phone</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900"
                      placeholder="e.g. afzaalrajput54@gmail.com"
                      required
                    />
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900"
                      placeholder="••••••••"
                      required
                    />
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <label className="flex items-center gap-1.5 text-slate-600 cursor-pointer">
                    <input type="checkbox" defaultChecked className="accent-blue-900" />
                    <span>Remember VIP login</span>
                  </label>
                  <button type="button" className="text-blue-900 font-bold hover:underline">
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#071530] hover:bg-blue-950 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <span>Sign In to Atelier</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                </button>
              </form>
            ) : (
              /* Register Form */
              <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Full Legal Name *</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900"
                      placeholder="e.g. Daniyal Rajput"
                      required
                    />
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Email Address *</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900"
                      placeholder="e.g. daniyal@example.com"
                      required
                    />
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Pakistani Mobile Number *</label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900"
                      placeholder="e.g. 0300 1234567"
                      required
                    />
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Create Password *</label>
                  <div className="relative">
                    <input
                      type="password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900"
                      placeholder="••••••••"
                      required
                    />
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#071530] hover:bg-blue-950 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md mt-2"
                >
                  Create Patron Profile
                </button>
              </form>
            )}
          </div>

          {/* Quick Demo Fill / Login */}
          <div className="pt-4 border-t border-slate-100">
            <button
              onClick={handleQuickDemoLogin}
              className="w-full py-2.5 bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>1-Click VIP Demo Login (Muhammad Afzaal Rajput)</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
