import "./Card.css";
function Card(props) {
  let { bookData } = props;
  console.log(bookData);
  return (
    <>
      {bookData?.map((item) => {
        return (
          <div className="card">
            <div className="card_img">
              <img src={item.img} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <button
              onClick={() => {
                props.clickEt(item.id);
              }}
            >
              Edit
            </button>
          </div>
        );
      })}
    </>
  );
}
export default Card;
