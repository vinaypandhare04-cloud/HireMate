type JobCardProps = {
  title: string;
  company: string;
  location: string;
  salary: string;
  skills: string[];
};

function JobCard({
  title,
  company,
  location,
  salary,
  skills,
}: JobCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
      <h3 className="text-2xl font-bold text-gray-800">
        {title}
      </h3>

      <p className="text-blue-600 font-semibold mt-2">
        {company}
      </p>

      <p className="text-gray-500 mt-1">
        📍 {location}
      </p>

      <p className="text-green-600 font-bold mt-2">
        {salary}
      </p>

      <div className="flex flex-wrap gap-2 mt-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
          >
            {skill}
          </span>
        ))}
      </div>

      <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700">
        Apply Now
      </button>
    </div>
  );
}

export default JobCard;