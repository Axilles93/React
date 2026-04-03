import "../card/Card.css";

function Card(props) {
  const { cardData } = props;
  return (
    <div className="card">
      <div className="card_img">
        <img src={cardData.imgUrl} alt="" />
      </div>
      <h2>{cardData.title}</h2>
      <p>{cardData.description}</p>
    </div>
  );
}

export default Card;
