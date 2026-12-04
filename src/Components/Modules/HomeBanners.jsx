import React from "react";

const HomeBanner = () => {
  const banners = [
    { id: 1, image: "/images/banner1.webp" },
    { id: 2, image: "/images/banner2.webp" },
    { id: 3, image: "/images/banner3.webp" },
    { id: 4, image: "/images/banner4.webp" },
    { id: 5, image: "/images/banner5.webp" },
  ];

  return (
    <>
      <div className="grid grid-cols-3 gap-5 px-25 mt-20">
        {banners.slice(0, 3).map((banner) => (
          <div key={banner.id} className="h-64 overflow-hidden rounded-4xl">
            <img
              src={banner.image}
              alt="SHEGLAM banner"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        <div className="col-span-2 overflow-hidden">
          <img
            src={banners[3].image}
            alt="SHEGLAM banner"
            className="w-full h-full object-cover rounded-4xl"
          />
        </div>

        <div className="overflow-hidden">
          <img
            src={banners[4].image}
            alt="SHEGLAM banner"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </>
  );
};

export default HomeBanner;
