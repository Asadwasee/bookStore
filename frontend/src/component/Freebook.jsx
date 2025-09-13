import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from "./Cards";
import { useState, useEffect } from "react";
import axios from "axios";

function Freebook() {
const [book, setBook] = useState([]);
useEffect(() => {
  const getBook = async () => {
    try {
     const res = await axios.get('http://localhost:4001/book')
     console.log(res.data);
     const data = res.data.filter((item) => item.category === "Free");
     setBook(data);
     
    } catch (error) {
      console.log(error);
      
    }
  }
  getBook();
  }, []);


  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div>
          <h1 className="font-bold text-2xl pb-2">Free Book</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ea placeat
            omnis, error quis laudantium repellat corrupti? Beatae corrupti iste
            accusantium quisquam error odio quos, adipisci tempore optio
            possimus esse modi.{" "}
          </p>
        </div>

        <div>
          <Slider {...settings}>
            {book.map((item) => (
              <div key={item.id}>
                {" "}
                {/* har slide ek div me hona chahiye */}
                <Cards item={item} />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
}
export default Freebook;
