import React, { useState } from "react";
import CardDiller from "./CardDiller";

const Dilerler = () => {
  const [diler, setDiler] = useState([
    {
      img: "/asses/images/apex.jpg",
      title: "Apex Auto Sales Group",
      info: ' "Apex Auto Sales Group MMC" (VÖEN: 2009315421) - Biz Azərbaycandan olan müştərilərə yüksək keyfiyyətli Çin elektrik avtomobilləri və ekoloji təmiz mobilliyin kütləvi yayılmasına, habelə texnoloji innovasiyalara töhfə verən tam xidmət spektri təqdim etməyə diqqət yetiririk. Yerli bazarda əhəmiyyətli oyunçu olaraq"',
      address: "Bakı ş., Nizami r., Babək pr., 205",
    },
    {
      img: "/asses/images/888.jpg",
      title: "Apex Auto Sales Group",
      info: ' "Apex Auto Sales Group MMC" (VÖEN: 2009315421) - Biz Azərbaycandan olan müştərilərə yüksək keyfiyyətli Çin elektrik avtomobilləri və ekoloji təmiz mobilliyin kütləvi yayılmasına, habelə texnoloji innovasiyalara töhfə verən tam xidmət spektri təqdim etməyə diqqət yetiririk. Yerli bazarda əhəmiyyətli oyunçu olaraq"',
      address: "Bakı ş., Nizami r., Babək pr., 205",
    },
    {
      img: "/asses/images/car.png",
      title: "Apex Auto Sales Group",
      info: ' "Apex Auto Sales Group MMC" (VÖEN: 2009315421) - Biz Azərbaycandan olan müştərilərə yüksək keyfiyyətli Çin elektrik avtomobilləri və ekoloji təmiz mobilliyin kütləvi yayılmasına, habelə texnoloji innovasiyalara töhfə verən tam xidmət spektri təqdim etməyə diqqət yetiririk. Yerli bazarda əhəmiyyətli oyunçu olaraq"',
      address: "Bakı ş., Nizami r., Babək pr., 205",
    },
  ]);
  return (
    <div className="dilerler">
      <div className="dilerlerTitle">
        <h1>DILERLER</h1>
      </div>
      <div className="dilerTop">
        <div className="dilerTopLeft"></div>
        <div className="dilerTopRight"></div>
      </div>

      <div className="cardsDiler">
        <CardDiller data={diler} />
      </div>
    </div>
  );
};

export default Dilerler;
