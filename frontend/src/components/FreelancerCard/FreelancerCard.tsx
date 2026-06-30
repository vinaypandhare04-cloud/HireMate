import {
  Star,
  MapPin,
  BadgeCheck,
  CircleDollarSign,
} from "lucide-react";

type FreelancerCardProps = {
  name: string;
  role: string;
  rating: number;
  location: string;
  hourlyRate: string;
  skills: string[];
  available: boolean;
};

function FreelancerCard({
  name,
  role,
  rating,
  location,
  hourlyRate,
  skills,
  available,
}: FreelancerCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-6 h-full flex flex-col">

      {/* Avatar */}
      <div className="flex justify-center">
        <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold text-blue-600">
          {name.charAt(0)}
        </div>
      </div>

      {/* Name */}
      <h3 className="text-2xl font-bold text-center mt-5">
        {name}
      </h3>

      {/* Role */}
      <p className="text-center text-gray-500 mt-1">
        {role}
      </p>

      {/* Rating */}
      <div className="flex justify-center items-center gap-2 mt-4">
        <Star
          className="text-yellow-500 fill-yellow-500"
          size={18}
        />
        <span className="font-semibold">
          {rating}
        </span>
      </div>

      {/* Info */}
      <div className="space-y-3 mt-6">

        <div className="flex items-center gap-3">
          <MapPin className="text-red-500" size={18} />
          <span>{location}</span>
        </div>

        <div className="flex items-center gap-3">
          <CircleDollarSign
            className="text-green-600"
            size={18}
          />
          <span>{hourlyRate}/hr</span>
        </div>

        <div className="flex items-center gap-3">
          <BadgeCheck
            className={
              available
                ? "text-green-600"
                : "text-gray-400"
            }
            size={18}
          />

          <span>
            {available
              ? "Available"
              : "Busy"}
          </span>
        </div>

      </div>

      {/* Skills */}
        <div className="flex flex-wrap justify-center gap-2 mt-6">
        {skills.map((skill) => (
            <span
                key={skill}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                >
                {skill}
            </span>
          ))}
        </div>

      {/* Button */}
        <div className="mt-auto pt-6">
            <button className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition-all duration-300">
                View Profile
            </button>
        </div>
    </div>
  );
}

export default FreelancerCard;