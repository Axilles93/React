import React from "react";

function WeatherFC(props) {
  return (
    <>
      <div>
        Bugun hava <span style={props.style}>{props.status}</span>
      </div>
    </>
  );
}

//burda islemir o sebebden yeni guncellemelre gore .ama class da isleyir
WeatherFC.defaultProps = {
  status: "yagmurlu",
  style: { color: "green", backgroundColor: "blue" },
};

export default WeatherFC;
