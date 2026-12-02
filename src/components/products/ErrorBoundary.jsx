import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  // Switch to the fallback screen when an error occurs
  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  // Log the error details
  componentDidCatch(error, info) {
    console.error("App crashed:", error, info);

    // A real app would send this to a logging service
  }

  // Render the component
  render() {
    if (this.state.hasError) {
      return (
        <div className="crash" role="alert">
          <h1>Something went wrong.</h1>

          <p>
            Please refresh the page. If it keeps happening,
            contact support.
          </p>

          <button
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Refresh
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
