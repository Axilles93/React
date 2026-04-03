import { useCallback, useMemo, useState } from "react";
import Memo from "./Memo";

const UseMemoMy = () => {
  //Bu kod, yalnız otherCount dəyişdikcə getCalgulateCount-u yenidən hesablayır. count dəyişməsinə baxmayaraq, getCalgulateCount dəyişməyəcək. Bununla yanaşı, someCalgulate funksiyası yalnız otherCount dəyişəndə yenidən işləyəcək.
  console.log("useMemo app render olundu", new Date().getTime());
  const [count, setCount] = useState(0);
  const [otherCount, setOtherCount] = useState(0);
  const getCalgulateCount = useMemo(() => {
    return someCalgulate(otherCount);
  }, [otherCount]);
  const testUptadeState = useCallback(() => {
    console.log("testUptade render olundu");
    setCount(1);
  }, []);

  return (
    <div>
      <div>
        <button
          onClick={() => {
            setCount(count + 1);
          }}
        >
          artir
        </button>
        <p>{count}</p>
      </div>
      <div>
        <button
          onClick={() => {
            setOtherCount(otherCount + 1);
          }}
        >
          OtherArtir
        </button>
        <p>{otherCount}</p>
      </div>
      <p> GetCalgulateCount: {getCalgulateCount}</p>
      <Memo count={count} testUptadeState={testUptadeState} />
    </div>
  );
};

const someCalgulate = (num) => {
  console.log("some calgulate render olundu");
  return num * 2;
};

export default UseMemoMy;
