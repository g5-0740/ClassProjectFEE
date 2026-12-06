
import React from "react";
import { Carousel } from "./Carousel";
import car1 from "./images/car1.jpg";
import car2 from "./images/car2.jpg";
import car3 from "./images/car3.jpg";
import car4 from "./images/car4.jpg";

const imageUrls = [car1, car2, car3, car4];

const App = () => {
  return (
    <div className="hf bg72 fyc">
      <h3>Image Carousel with Swiper Library</h3>

      <div className="fyc bg71 p3 br2 mt2">
        <div>
          <Carousel imageUrls={imageUrls} />
        </div>
      </div>
    </div>
  );
};

export default App;

