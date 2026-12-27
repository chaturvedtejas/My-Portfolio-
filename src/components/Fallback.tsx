import { Component, PropsWithChildren, ReactNode } from "react";

/** Shows something else if a 3D part fails, instead of an empty page. */
class Fallback extends Component<PropsWithChildren<{ show: ReactNode }>> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.show : this.props.children;
  }
}

export default Fallback;
