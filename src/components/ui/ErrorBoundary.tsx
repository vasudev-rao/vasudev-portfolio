"use client";

import { Component, type ReactNode } from "react";

/** Catches render errors in a subtree (used around WebGL) and shows `fallback` instead of crashing the page. */
export class ErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override componentDidCatch(error: Error) { console.error("[ErrorBoundary]", error.message); }
  override render() { return this.state.failed ? this.props.fallback : this.props.children; }
}
