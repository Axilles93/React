import "./App.css";
import Card from "./components/Card";

function App() {
  let data = [
    {
      id: 1,
      title: "seyx",
      description: "menim adim",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkPMGpcj8ZxcDG-1GNxGP9hwts86ZWYHcWYQ&s",
    },
    {
      id: 2,
      title: "sahin",
      description: "menim adim",
      img: "https://thumbs.dreamstime.com/b/hand-book-logo-illustration-art-background-43965136.jpg",
    },
    {
      id: 3,
      title: "samir",
      description: "menim adim",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ-o86obF-UTdLqsqqiUM6O82URx7R52fXlw&s",
    },
  ];

  function clickEt(id) {
    console.log(id);
  }
  return (
    <div className="App">
      <div className="cards_box">
        <Card bookData={data} clickEt={clickEt} />
      </div>
    </div>
  );
}

export default App;
