import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, errorMessage: error.message || 'An unexpected error occurred.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('KnowCrics ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[55vh] flex items-center justify-center px-4 py-16">
          <div className="glass-card rounded-3xl p-8 max-w-lg w-full text-center border border-red-500/30">
            <AlertTriangle className="w-12 h-12 text-[#F5C451] mx-auto mb-4" />
            <h2 className="font-display text-2xl font-bold text-white">
              {this.props.fallbackTitle || 'Something Went Out of Bounds'}
            </h2>
            <p className="text-sm text-slate-400 mt-2">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                window.location.href = '/';
              }}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00FF87] text-[#04070D] font-display font-bold text-sm hover:bg-emerald-300 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Return to Stadium</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
