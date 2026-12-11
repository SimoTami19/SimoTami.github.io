import { Component, type ReactNode } from 'react'

// Renders `fallback` if a child throws (e.g. the 3D chunk or the model fails to load).
export default class ErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
