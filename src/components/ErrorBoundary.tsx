import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#E6DFD2] rounded-xl p-8 space-y-5 shadow-xs">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#8C3F23]">
              <AlertTriangle className="w-5 h-5" />
              <span>Service Notice</span>
            </div>
            <h1 className="font-display text-2xl font-semibold text-[#143B27]">
              Something interrupted this page
            </h1>
            <p className="text-sm text-[#44403C] leading-relaxed">
              We could not complete the current view. Please reload the page or return to the KVK Durg home page.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reload Page</span>
              </button>
              <a
                href="/"
                className="inline-flex items-center px-5 py-2.5 rounded-lg border border-[#D6CEBE] hover:bg-[#F4F0E8] text-[#143B27] text-sm font-medium transition-colors"
              >
                Return Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
