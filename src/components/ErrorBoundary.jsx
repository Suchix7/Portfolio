import React from "react";
import { site } from "../content";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Render error:", error, errorInfo);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="grid min-h-screen place-items-center bg-night px-6 text-center text-white">
        <div className="max-w-md">
          <p className="label justify-center text-acid">Something broke</p>
          <h1 className="display mt-5 text-5xl">
            This page hit <span className="accent">an error.</span>
          </h1>
          <p className="mt-5 text-white/65">
            Reloading usually fixes it. If it doesn't, email me at{" "}
            <a className="text-white underline underline-offset-4" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-8 inline-flex h-12 items-center rounded-full bg-acid px-6 font-medium text-black transition-colors hover:bg-white"
          >
            Reload the page
          </button>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
