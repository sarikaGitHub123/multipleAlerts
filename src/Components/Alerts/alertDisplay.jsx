import react, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addAlerts, removeAlert } from "./alertSlice";

const AlertBox = () => {
  const { alertData } = useSelector((state) => state.alertReducer);
  const dispatch = useDispatch();
  const [count, setCount] = useState(1);
  const onButtonClick = () => {
    const newAlert = { message: `click alert ${count}`, id: Math.random() };
    dispatch(addAlerts(newAlert));
    setCount((prev) => prev + 1);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      console.log("Interval is running");
      if (alertData.length == 0) {
        clearInterval(timer);
        setCount(0);
        return;
      } else {
        const data = alertData[0];
        dispatch(removeAlert(data));
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [alertData]);

  return (
    <div>
      <button onClick={onButtonClick}>Click to see alerts</button>
      <div>
        {alertData?.map((alerts) => (
          <div
            key={alerts.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <p>{alerts.message}</p>
            <button>Close</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertBox;
