// import React from 'react'

import { useSelector } from "react-redux";
import Index from "./page/Index";

// import Bai6 from "./components/EX6/Bai6";

// import Bai5 from "./components/EX5/Bai5";

// import Bai2 from "./components/EX2/Bai2";
// import Bai3 from "./components/EX3/Bai3";
// import Bai4 from "./components/EX4/Bai4";
// import Bai1 from "./components/EX1/Bai1";

export default function App() {
  const login = useSelector((state: any) => state.login);
  console.log("Thông tin đăng nhập: ", login);

  return (
    <div>
      {
        /* <Bai1></Bai1> */
        // <Bai2></Bai2>
        // <Bai3></Bai3>
        // <Bai4></Bai4>
        // <Bai5></Bai5>
        // <Bai6></Bai6>
        <Index></Index>
      }
    </div>
  );
}
