import { Link } from "react-router-dom";

const CategoryCard = ({ title, image, color, bgColor }) => {
  return (
    <Link to={`/category/${title.toLowerCase()}`}>
      {" "}
      <div
        className={` relative overflow-hidden group cursor-pointer rounded-2xl border-10 ${color} p-3 `}
      >
        <img
          src={image}
          alt=""
          className="  aspect-square w-full rounded-xl object-cover"
        />
        <div
          style={{ backgroundColor: bgColor }}
          className={`absolute inset-x-0 bottom-0 h-1/4 z-10 flex  translate-y-full items-center
      justify-center ${bgColor} transition-transform duration-500 ease-out group-hover:translate-y-0`}
        >
          <h3 className="text-2xl font-bold">{title}</h3>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
