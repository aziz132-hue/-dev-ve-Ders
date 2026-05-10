import React from 'react';

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' }>(
  ({ className, variant = 'primary', ...props }, ref) => {
    const variants = {
      primary: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm font-bold',
      secondary: 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm font-bold',
      outline: 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold',
    };

    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center rounded-2xl px-5 py-2.5 text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-3xl border border-slate-100 bg-white p-6 shadow-sm ${className}`}>
    {children}
  </div>
);

export { Button, Card };
