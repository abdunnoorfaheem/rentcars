import React from "react";
import Container from "../Container";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { FaApple } from "react-icons/fa";
import Image from "../image";
import Car from "../../assets/car.png";

const Banner = () => {
  return (
    <>
      <section className=' bg-[url("../../src/assets/banner.png")] bg-center bg-cover bg-no-repeat h-300'>
        <Container>
          <div className="flex items-center justify-between ">
            <div className="mt-100">
              <div className="">
                <h1 className="text-5xl font-bold w-98">
                  Find, book and rent a car{" "}
                  <span className="relative inline-block text-[#1572D3]">
                    Easily{" "}
                    <span className="absolute -bottom-3 left-0 w-full h-3 border-t-[6px] border-[#1572D3] rounded-tl-[100%] rounded-tr-[40%] -rotate-2"></span>
                  </span>
                </h1>
                <p className="py-10 w-87.25 text-[#272727]">
                  Get a car wherever and whenever you need it with your IOS and
                  Android device.
                </p>
              </div>
              <div className="flex gap-x-3">
                <div className="flex items-center gap-x-2 bg-black text-white px-3 py-2 rounded-2xl cursor-pointer">
                  <div className="">
                    <IoLogoGooglePlaystore className="text-4xl" />
                  </div>
                  <div className="">
                    <h6>GET IT ON</h6>
                    <h4>Google Play</h4>
                  </div>
                </div>
                <div className="flex items-center gap-x-2 bg-black text-white px-3 py-2 rounded-2xl cursor-pointer">
                  <div className="">
                    <FaApple className="text-4xl" />
                  </div>
                  <div className="">
                    <h6>Download on the</h6>
                    <h4>App Store</h4>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </Container>
        <div className="absolute right-0 top-70 ">
        <Image imgSrc={Car}/>
     </div>
      </section>
    </>
  );
};

export default Banner;
