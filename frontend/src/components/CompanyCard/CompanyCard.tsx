import {
  Building2,
  MapPin,
  BriefcaseBusiness,
  Star,
  Users,
} from "lucide-react";

type CompanyCardProps = {
  company: string;
  location: string;
  rating: number;
  jobs: number;
  employees: string;
};

function CompanyCard({
  company,
  location,
  rating,
  jobs,
  employees,
}: CompanyCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-6">

      {/* Company Logo */}
      <div className="flex justify-center">
        <div className="w-20 h-20 rounded-2xl bg-blue-100 flex items-center justify-center">
          <Building2 className="text-blue-600" size={40} />
        </div>
      </div>

      {/* Company Name */}
      <h3 className="text-2xl font-bold text-center mt-5">
        {company}
      </h3>

      {/* Rating */}
      <div className="flex justify-center items-center gap-2 mt-3">
        <Star
          className="text-yellow-500 fill-yellow-500"
          size={18}
        />
        <span className="font-semibold">{rating}</span>
      </div>

      {/* Details */}
      <div className="space-y-4 mt-6">

        <div className="flex items-center gap-3">
          <MapPin className="text-red-500" size={18} />
          <span>{location}</span>
        </div>

        <div className="flex items-center gap-3">
          <BriefcaseBusiness
            className="text-green-600"
            size={18}
          />
          <span>{jobs} Open Jobs</span>
        </div>

        <div className="flex items-center gap-3">
          <Users className="text-blue-600" size={18} />
          <span>{employees} Employees</span>
        </div>

      </div>

      {/* Button */}
      <button className="mt-8 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition-all duration-300">
        View Jobs
      </button>

    </div>
  );
}

export default CompanyCard;