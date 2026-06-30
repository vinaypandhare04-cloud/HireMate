type CategoryCardProps = {
  title: string;
};

function CategoryCard({ title }: CategoryCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300 cursor-pointer">
      <h3 className="text-xl font-semibold text-center text-blue-600">
        {title}
      </h3>
    </div>
  );
}

export default CategoryCard;