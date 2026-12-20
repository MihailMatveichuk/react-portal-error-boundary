import { Component } from "react";

export class ErrorBoundary extends Component {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return (
                <button onClick={() => this.setState({ hasError: false })}>
                    Перезапустить радар
                </button>
            );
        }

        return this.props.children;
    }
}
