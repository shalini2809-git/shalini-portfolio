"use client";

import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class SceneErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully degrade WebGL scene if hardware acceleration is unavailable
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(59,130,246,0.16),transparent_60%)]" />
        )
      );
    }
    return this.props.children;
  }
}
