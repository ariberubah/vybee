import { StrictMode, Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import './styles.css';
import './native.css';
import { BookingProvider } from './state/BookingStore';
import { LazyMotion, MotionConfig } from 'framer-motion';
import { BrandLogo } from './components/BrandLogo';

const loadMotionFeatures = () => import('./lib/motion-features').then((module) => module.default);

class ErrorBoundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }
  render() {
    if (this.state.error)
      return (
        <main className="error-page">
          <a href="/" className="brand" aria-label="Vybee home">
            <BrandLogo />
          </a>
          <h1>Something went wrong</h1>
          <p>Please reload the page to continue your booking.</p>
          <a href="/">Back to Home</a>
        </main>
      );
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <LazyMotion features={loadMotionFeatures} strict>
        <MotionConfig
          reducedMotion="user"
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <BrowserRouter>
            <BookingProvider>
              <App />
            </BookingProvider>
          </BrowserRouter>
        </MotionConfig>
      </LazyMotion>
    </ErrorBoundary>
  </StrictMode>,
);
