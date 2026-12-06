import { Component } from "react";

// Keeps a failed 3D canvas or captcha from taking down the whole page.
class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback ?? null : this.props.children;
  }
}

export default ErrorBoundary;
