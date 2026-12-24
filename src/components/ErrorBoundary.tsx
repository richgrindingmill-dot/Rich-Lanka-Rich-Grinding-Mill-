import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col items-center justify-center px-6 text-center">
          <p className="font-mono text-xs tracking-[0.22em] text-[#D3FF33] uppercase mb-4">
            / ERROR
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Something went wrong.
          </h1>
          <p className="text-neutral-400 max-w-md mb-8 text-sm leading-relaxed">
            An unexpected error interrupted this page. Please refresh to return to Rich Lanka.
          </p>
          <button
            type="button"
            onClick={() => window.location.assign('/')}
            className="rounded-full bg-[#D3FF33] text-[#0A0A0A] font-mono text-xs font-semibold tracking-[0.18em] uppercase px-6 py-3 hover:brightness-110 transition cursor-pointer"
          >
            Return home
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
