import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundPageProps {
  attemptedPath: string;
  onGoHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  attemptedPath,
  onGoHome,
}) => {
  return (
    <main className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-8 sm:p-10 text-center space-y-6">
        <div className="w-12 h-12 mx-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1020] flex items-center justify-center text-[#4D7CFE]">
          <Compass className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <p className="font-mono-tabular text-xs font-semibold text-[#4D7CFE]">
            404 · Page Not Found
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-[#F8FAFC]">
            This URL Could Not Be Found
          </h1>
          <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
            The requested path{' '}
            <code className="font-mono-tabular text-xs text-slate-800 dark:text-slate-200">
              {attemptedPath}
            </code>{' '}
            does not match an active portfolio page or case study.
          </p>
        </div>

        <button
          type="button"
          onClick={onGoHome}
          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Portfolio Home</span>
        </button>
      </div>
    </main>
  );
};
