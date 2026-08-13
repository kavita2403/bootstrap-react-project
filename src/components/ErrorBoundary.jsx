import { Component } from "react";
import "../css/not-found.css";

// ErrorBoundary — catches render-time errors anywhere below it in the tree
// and shows a calm fallback instead of a blank white screen. Class
// component because React only supports error boundaries via
// getDerivedStateFromError/componentDidCatch (no hook equivalent yet).
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Uncaught error in My Dream Home:", error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.assign("/");
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="container text-center">
            <span className="eyebrow justify-content-center">Something Went Wrong</span>
            <h1 className="error-boundary__title">This page hit a snag</h1>
            <p className="section-lede mx-auto">
              Sorry about that — an unexpected error stopped this page from loading. Try going
              back home.
            </p>
            <button type="button" className="btn-brass" onClick={this.handleReload}>
              Back Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
