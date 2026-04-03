import React, { Component } from "react";

class StateCS extends Component {
  state = {
    count: 0,
  };

  increase() {
    this.setState({
      count: this.state.count + 1,
    });
  }

  decrease() {
    this.setState({
      count: this.state.count - 1,
    });
  }

  render() {
    return (
      <>
        <h1>Sayi:{this.state.count}</h1>
        <button onClick={() => this.increase()} style={this.props.style}>
          Artir
        </button>

        <button onClick={() => this.decrease()} style={this.props.style}>
          Azalt
        </button>
      </>
    );
  }
}

export default StateCS;
