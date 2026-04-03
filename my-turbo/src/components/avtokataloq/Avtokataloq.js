import { Link, Outlet, useNavigate } from "react-router-dom";
import "../avtokataloq/Avtokataloq.css";
import Card from "../card/Card";

const Avtokataloq = (props) => {
  const navigate = useNavigate();
  const { data } = props;

  const handleClick = (id) => {
    console.log(id);
    navigate(`/avtokataloq/${id}`);
  };

  return (
    <div className="cataloqAll">
      <div className="cataloq">
        <div className="cataloqTop">
          <div className="cataloqLeft">
            <h2>Kataloq</h2>
          </div>
          <div className="cataloqRight">
            <Link to="/Popular">Popular markalar</Link>
            <Link to="/Markalar">Bütün markalar</Link>
          </div>
        </div>
        <div className="cataloqCards">
          {data?.length > 0 ? (
            data?.map((item, index) => (
              <Card item={item} key={index} handleClick={handleClick} />
            ))
          ) : (
            <h1>Melumat tapilmadi</h1>
          )}
        </div>
      </div>
    </div>
  );
};

export default Avtokataloq;
