import * as React from 'react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Mail, Lock, Loader2, AlertCircle, Info, Chrome, LogIn, UserPlus, HelpCircle } from 'lucide-react';

export const LoginPage = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [manual, setManual] = useState(false);
  const [manualLink, setManualLink] = useState('');

  const getRedirectUri = () => {
    return 'https://ai.studio/apps/ac376588-bcf3-4b29-9bea-1403b7d9080d';
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setMessage({ type: 'error', text: 'Please fill in all fields.' });
      return;
    }
    
    setLoading(true);
    setMessage(null);

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: getRedirectUri(),
          },
        });
        
        if (error) throw error;
        
        // Supabase might auto-confirm, or send an email depending on configurations
        if (data.session) {
          setMessage({
            type: 'success',
            text: 'Account created and logged in successfully!',
          });
        } else {
          setMessage({
            type: 'success',
            text: 'Confirmation email sent! Check your inbox, or paste the signup link below using the manual link tool.',
          });
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        
        if (error) throw error;
      }
    } catch (err: any) {
      setMessage({
        type: 'error',
        text: err.message || 'An error occurred during authentication.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: getRedirectUri(),
        },
      });
      if (error) throw error;
    } catch (err: any) {
      setMessage({
        type: 'error',
        text: err.message || 'Google login failed.',
      });
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 px-4 py-12">
      {/* Decorative Warm Accents */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600" />
      
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 p-8 relative overflow-hidden">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 font-bold text-2xl mb-4">
            FF
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Food<span className="text-orange-500">Fix</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Great taste, delivered with ease</p>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(false);
              setMessage(null);
            }}
            className={`py-2 text-sm font-semibold rounded-xl transition-all duration-250 flex items-center justify-center gap-2 ${
              !isSignUp
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-500 hover:text-slate-950'
            }`}
          >
            <LogIn className="w-4 h-4" />
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSignUp(true);
              setMessage(null);
            }}
            className={`py-2 text-sm font-semibold rounded-xl transition-all duration-250 flex items-center justify-center gap-2 ${
              isSignUp
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-500 hover:text-slate-950'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            Sign Up
          </button>
        </div>

        {/* Alert Messages */}
        {message && (
          <div
            className={`p-4 rounded-2xl mb-6 flex items-start gap-3 border text-sm ${
              message.type === 'success'
                ? 'bg-emerald-50 border-emerald-100 text-emerald-800'
                : 'bg-red-50 border-red-100 text-red-800'
            }`}
          >
            {message.type === 'success' ? (
              <Info className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            )}
            <div>{message.text}</div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
              <input
                id="email-input"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
              <input
                id="password-input"
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
              />
            </div>
          </div>

          <button
            id="auth-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white py-3 rounded-2xl font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isSignUp ? (
              'Create Account'
            ) : (
              'Log In'
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-slate-100"></div>
          </div>
          <span className="relative bg-white px-3 text-xs font-medium text-slate-400">
            or continue with
          </span>
        </div>

        {/* Google OAuth Provider */}
        <button
          id="google-provider-btn"
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full border border-slate-200 hover:bg-slate-50 active:bg-slate-100 text-slate-700 py-3 rounded-2xl font-semibold transition flex items-center justify-center gap-2 cursor-pointer"
        >
          <Chrome className="w-4 h-4 text-red-500" />
          <span>Google Account</span>
        </button>

        {/* Manual Redirect Option for Frame environments */}
        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          {!manual ? (
            <button
              id="show-manual-btn"
              type="button"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-600 transition underline decoration-dotted"
              onClick={() => setManual(true)}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Need to paste confirmation link manually?
            </button>
          ) : (
            <div className="bg-slate-50 p-4 rounded-2xl text-left border border-slate-100">
              <h4 className="text-xs font-bold text-slate-700 mb-2">Manual Redirection Helper</h4>
              <p className="text-[11px] text-slate-500 mb-3 leading-relaxed">
                If emails or redirect flows are restricted in the nested preview, copy the verification or login URL from your email box and paste it here directly:
              </p>
              <div className="flex gap-2">
                <input
                  id="manual-link-input"
                  type="text"
                  placeholder="https://your-applet.run.app/#access_token=..."
                  value={manualLink}
                  onChange={(e) => setManualLink(e.target.value)}
                  className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-slate-400"
                />
                <button
                  id="submit-manual-link-btn"
                  type="button"
                  onClick={() => {
                    if (manualLink) {
                      window.location.href = manualLink;
                    }
                  }}
                  className="bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded-xl text-xs font-bold transition"
                >
                  Confirm Link
                </button>
              </div>
              <button
                id="hide-manual-btn"
                type="button"
                className="text-[10px] text-slate-400 hover:text-slate-600 mt-2 hover:underline"
                onClick={() => setManual(false)}
              >
                Hide panel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
