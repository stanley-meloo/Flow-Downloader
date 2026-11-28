import { Component } from "react";

// Keeps a crash in one part of the screen from blanking the whole app (React
// unmounts everything when an error isn't caught). The part is replaced by
// `fallback` (nothing by default) and the error goes to the console / log.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error(`[${this.props.name || "ui"}] crashed:`, error, info?.componentStack);
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
