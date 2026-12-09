import React from "react";
import Container from "../Container";
import Image from "../image";
import Logo from "../../assets/logo.png";
import Button from "../Button";

const Header = () => {
  return (
    <>
      <header className="absolute top-0 z-10 w-full">
        <Container>
          <div className="flex justify-between items-center py-7.5">
            <div className="">
              <a href="#">
                <Image imgSrc={Logo} imgAlt={"image"} />
              </a>
            </div>
            <div className="">
              <ul className="flex gap-x-10 text-[#484848] font-medium">
                <li>
                  <a href="#">Become a renter</a>
                </li>
                <li>
                  <a href="#">Rental deals</a>
                </li>
                <li>
                  <a href="#">How it work</a>
                </li>
                <li>
                  <a href="#">Why choose us</a>
                </li>
              </ul>
            </div>
            <div className="">
              <Button
                className={
                  "hover:bg-[#1572D3] text-[#484848] font-medium hover:text-white rounded-lg mr-3 duration-300"
                }
              >
                Sign up
              </Button>
              <Button
                className={
                  "hover:bg-[#1572D3] hover:text-white text-[#484848] font-medium rounded-lg duration-300"
                }
              >
                Sign in
              </Button>
            </div>
          </div>
        </Container>
      </header>
    </>
  );
};

export default Header;
