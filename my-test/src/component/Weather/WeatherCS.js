import React, { Component } from "react";

class WeatherCS extends Component {
  render() {
    return (
      <div>
        Bugun hava <span style={this.props.style}>{this.props.status}</span>
      </div>
    );
  }
}
WeatherCS.defaultProps = {
  status: "buludlu",
  style: { backgroundColor: "purple", color: "white" },
};

export default WeatherCS;
