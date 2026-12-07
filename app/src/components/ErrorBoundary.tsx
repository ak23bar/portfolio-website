import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode; label?: string }
type State = { error: Error | null }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(this.props.label || 'ErrorBoundary', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <pre
          style={{
            margin: '1rem',
            padding: '1rem',
            color: '#f88',
            whiteSpace: 'pre-wrap',
            font: '14px/1.4 ui-monospace, monospace',
          }}
        >
          {this.props.label ? `${this.props.label}: ` : ''}
          {this.state.error.message}
          {'\n'}
          {this.state.error.stack}
        </pre>
      )
    }
    return this.props.children
  }
}
