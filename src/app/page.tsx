import Image from "next/image";
import image_logo from "../../public/Frame 50766.svg";
import Link from "next/link";
import CarouselPage from "./SlickCarousel/page";

export const page = () => {
  return (
    <>
      <div className="w-full h-full bg-red-300">
        <div className="navbar flex items-center justify-between md:hidden bg-white p-4">
          <div className="btn flex items-center gap-2 rounded-3xl border border-black-2 p-2">
            <div className="w-5 h-5 rounded-full bg-red-700"></div>
            <span>Gold 24 KT RS.11029</span>
          </div>
          <div className="logo">
            <Image src={image_logo} width={150} height={30} alt="hey" />
          </div>
          <div className="right ">
            <Link href="/ItemList">Live shop</Link>
          </div>
        </div>
        <div className="mega_menu flex items-center justify-between p-3 relative group w-full">
          <p>Explore</p>
          <div className="nav_links flex items-center gap-5">
            <div className="">
              <p>Diamond Gems</p>

              <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg w-full p-6">
                <p>hey there </p>
                <p>hey there </p>
                <p>hey there </p>
              </div>
            </div>
          </div>
          <div className="right_links">
            <p>Home</p>
          </div>
        </div>

        <CarouselPage />
      </div>
    </>
  );
};

export default page;
