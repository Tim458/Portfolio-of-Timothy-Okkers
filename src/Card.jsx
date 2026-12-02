
const Card = ({ title, description }) => {
  return (
    <div className="w-full max-w-xs bg-gray-700 text-center hover:scale-[1.02] rounded-md cursor-pointer min-h-60 transition-all p-5 intersect-once intersect:motion-preset-blur-up motion-duration-2000 sm:max-w-[18rem]">
      <h3 className="text-xl text-red-50">{title}</h3>
      <p className="text-gray-300 font-light p-3">{description}</p>
    </div>
  );
};

export default Card;