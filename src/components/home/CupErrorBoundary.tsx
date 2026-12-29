import { Component, type ReactNode } from "react";

export interface CupErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
  onError?: (err: Error) => void;
}

interface CupErrorBoundaryState {
  hasError: boolean;
}

export class CupErrorBoundary extends Component<
  CupErrorBoundaryProps,
  CupErrorBoundaryState
> {
  state: CupErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CupErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    this.props.onError?.(error);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
