import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../hooks/useAuthStore';
import { useToast } from '../hooks/useToastStore';
import { ShieldCheck, Mail, Lock, AlertCircle, Loader2 } from 'lucide-react';

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const showToast = useToast();
  const { user, login, loading, error } = useAuthStore();

  // Redirect target
  const from = location.state?.from?.pathname || '/';
  const customMessage = location.state?.message;

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: '',
      password: ''
    }
  });

  // Display custom redirect message
  useEffect(() => {
    if (customMessage) {
      showToast(customMessage, 'info');
    }
  }, [customMessage]);

  // If already logged in, redirect
  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password);
      showToast("Signed in successfully!", "success");
    } catch (err) {
      // Error is already managed in auth store state
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 glass p-8 rounded-3xl border border-border-custom shadow-2xl relative overflow-hidden bg-bg-secondary/40">
        
        {/* Glow blur background circles */}
        <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-accent/10 blur-xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full bg-accent/5 blur-xl pointer-events-none" />

        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black text-text-primary tracking-tight uppercase">
            Welcome Back
          </h2>
          <p className="text-xs text-text-muted">
            Access your keys and purchase history
          </p>
        </div>

        {/* Global error banner */}
        {error && (
          <div className="bg-danger/10 border border-danger/30 text-danger p-3.5 rounded-xl text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          {/* Email input */}
          <div className="space-y-1">
            <label className="text-xs text-text-muted font-bold uppercase tracking-wider block">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
                className="w-full h-11 pl-10 pr-4 bg-bg-secondary text-text-primary placeholder-text-muted/50 rounded-xl border border-border-custom focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-sm"
                placeholder="you@example.com"
              />
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            </div>
            {errors.email && (
              <span className="text-[10px] text-danger font-semibold flex items-center gap-1 mt-1">
                <AlertCircle className="w-3 h-3" />
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Password input */}
          <div className="space-y-1">
            <label className="text-xs text-text-muted font-bold uppercase tracking-wider block">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters"
                  }
                })}
                className="w-full h-11 pl-10 pr-4 bg-bg-secondary text-text-primary placeholder-text-muted/50 rounded-xl border border-border-custom focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-sm"
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
              />
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            </div>
            {errors.password && (
              <span className="text-[10px] text-danger font-semibold flex items-center gap-1 mt-1">
                <AlertCircle className="w-3 h-3" />
                {errors.password.message}
              </span>
            )}
          </div>

          {/* CTA Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent hover:bg-accent-hover text-text-primary py-3 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-accent/25 hover:shadow-accent/40 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-xs text-text-muted">
            Don't have an account?{' '}
            <Link
              to="/register"
              state={{ from: location.state?.from }}
              className="text-accent hover:text-accent-hover font-semibold transition-colors"
            >
              Sign up now
            </Link>
          </p>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[10px] text-text-muted pt-2 border-t border-border-custom">
          <ShieldCheck className="w-4 h-4 text-success" />
          <span>Demo auth sandbox. Try test@test.com / 123456</span>
        </div>
      </div>
    </div>
  );
};
export default Login;
