import Card from "../componentSmall/card/Card";
import "../componentSmall/Main.css";

export default function Main() {
  const data = [
    {
      title: "card1",
      description: "haqqinda1",
      imgUrl: "image/img1.jpg",
    },
    {
      title: "card2",
      description: "haqqinda2",
      imgUrl: "image/img2.webp",
    },
    {
      title: "card3",
      description: "haqqinda3",
      imgUrl: "image/img3.jpeg",
    },
  ];
  return (
    <>
      <main>
        <h1>
          Superior Collaboration<span>Visualize Quality</span>
        </h1>
        <p>
          Proactively envisioned multimedia based expertise and cross-media
          growth strategies. Seamlessly visualize quality intellectual capital
          without superior collaboration and idea-sharing. Holistically
          pontificate installed base portals after maintainable products.
        </p>
        <div className="cards">
          {data?.map((item) => {
            return <Card cardData={item} />;
          })}
        </div>
      </main>
    </>
  );
}
