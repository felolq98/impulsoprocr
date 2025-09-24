import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center">
          <p className="text-red-800 font-medium">Algo salió mal, recarga la página.</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-3 inline-flex items-center rounded-lg px-4 py-2 bg-red-600 text-white hover:bg-red-700 transition"
          >
            Recargar
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}