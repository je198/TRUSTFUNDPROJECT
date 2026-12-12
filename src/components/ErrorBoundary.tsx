import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred in the portal.',
    };
  }

  handleReset = (): void => {
    this.setState({ hasError: false, message: '' });
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    let displayDetail = this.state.message;
    try {
      const parsed = JSON.parse(this.state.message) as {
        error?: string;
        operationType?: string;
        path?: string;
      };
      if (parsed && parsed.error) {
        displayDetail = `${parsed.error}${parsed.path ? ` (Resource: ${parsed.path})` : ''}`;
      }
    } catch {
      // keep raw message
    }

    return (
      <div className="min-h-screen bg-[#F5F4F0] dark:bg-[#111110] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white dark:bg-[#1A1917] border border-stone-200 dark:border-stone-800 p-8">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#92400E] dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Trust Fund Project E.A.C.
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-stone-900 dark:text-stone-50">
                Action could not be completed
              </h2>
              <p className="mt-3 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                {displayDetail}
              </p>
              <button
                type="button"
                onClick={this.handleReset}
                className="mt-6 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#92400E] hover:bg-[#78350F] dark:bg-amber-600 dark:hover:bg-amber-500 text-white transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Return to Portal</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
