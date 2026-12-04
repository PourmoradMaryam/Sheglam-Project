import Slider from "../Modules/Slider";
import CategoryCard from "../Modules/CategoryCard";
import HomeBanners from "../Modules/HomeBanners";
const products = [
  { id: 1, src: "/images/slide1.webp" },
  { id: 2, src: "/images/slide2.webp" },
  { id: 3, src: "/images/slide3.webp" },
  { id: 4, src: "/images/slide4.webp" },
];
const Categories = [
  {
    id: 1,
    title: "Eyes",
    image: "/images/eyes.webp",
    color: "border-blue-200",
    bgColor: "bg-blue-200",
  },
  {
    id: 2,
    title: "Face",
    image: "/images/face.webp",
    color: "border-pink-200",
    bgColor: "bg-pink-200",
  },
  {
    id: 3,
    title: "Lips",
    image: "/images/lips.webp",
    color: "border-red-200",
    bgColor: "bg-red-200",
  },
  {
    id: 4,
    title: "Tools",
    image: "/images/tools.webp",
    color: "border-purple-200",
    bgColor: "bg-purple-200",
  },
];

const sliderBanner = [
  { id: 1, src: "/images/sliderBanner1.webp" },
  { id: 2, src: "/images/sliderBanner2.webp" },
  { id: 3, src: "/images/sliderBanner3.webp" },
  { id: 4, src: "/images/sliderBanner4.webp" },
];

const HomeTemplate = () => {
  return (
    <>
      <Slider images={products.slice(0, 4)} slidesPerView={1} />

      <h1 className="text-4xl md:text-6xl font-extrabold text-center my-20">
        Cuate Your Look
      </h1>

      <div className="grid grid-cols-2 gap-10   md:grid-cols-4 md:gap-10  lg:grid-cols-4 lg:gap-18  mt-15  px-25  ">
        {Categories.map((category) => (
          <CategoryCard
            key={category.id}
            title={category.title}
            image={category.image}
            color={category.color}
            bgColor={category.bgColor}
          />
        ))}
      </div>

      <h1 className="text-4xl md:text-6xl font-extrabold text-center my-20">
        Your Hot Takes
      </h1>

      <HomeBanners />

      <h1 className="text-4xl md:text-6xl font-extrabold text-center my-20">
        Your Hot Takes
      </h1>

      <Slider images={sliderBanner} slidesPerView={1} />
    </>
  );
};

export default HomeTemplate;
