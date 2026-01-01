import React from "react";
import Banner from "./components/home/Banner";
import Taste from "./components/home/Taste";

import PizzaSlider from "./components/home/PizzaSlider";
import PastaSlider from "./components/home/PastaSlider";
import Testimonial from "./components/home/Testimonial";
import BurgerSlider from "./components/home/BurgerSlider";

const page = () => {
  return (
    <>
      <Banner />
      <Taste />
      <PizzaSlider />
      <BurgerSlider />
      <PastaSlider />
      <Testimonial />
    </>
  );
};

export default page;
