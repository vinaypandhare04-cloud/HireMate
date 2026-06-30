import { useState } from "react";

import {
  BriefcaseBusiness,
  Users,
  Building2,
  MapPin,
  IndianRupee,
  Star,
  Heart,
  Clock3,
} from "lucide-react";

function Hero() {
  const [liked, setLiked] = useState(false);
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE */}
          <div>

            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 px-5 py-2 rounded-full text-sm font-medium mb-6 shadow-lg">
              🚀 Trusted by Students & Startups
            </span>

            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
                Find Your
              <br />
              <span className="text-blue-200">
                Dream Job
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg lg:text-xl text-blue-100 leading-8">
              Connect with innovative startups, leading companies, and talented freelancers.
              Build your career, showcase your skills, and discover exciting opportunities—all in one place.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300">
                Hire Talent
              </button>

              <button className="border border-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transition-all duration-300">
                Find Work
              </button>

            </div>

            {/* Statistics */}

            <div className="grid grid-cols-3 gap-6 mt-14">

              <div>
                <h2 className="text-3xl font-bold">500+</h2>
                <p className="text-blue-200">Companies</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold">5K+</h2>
                <p className="text-blue-200">Jobs</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold">2K+</h2>
                <p className="text-blue-200">Freelancers</p>
              </div>

            </div>

          </div>

    
          {/* RIGHT SIDE */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-8 text-gray-800 w-full max-w-md mx-auto hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

              {/* Header */}
              <div className="flex items-start justify-between gap-4">

                <div className="flex items-center gap-4 flex-1 min-w-0">

                  <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <BriefcaseBusiness className="text-blue-600" size={32} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-2xl font-bold truncate">
                      Frontend Developer
                    </h3>

                    <p className="text-gray-500">
                      Google
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => setLiked(!liked)}
                  className="p-2 rounded-full hover:bg-red-50 transition">
                  <Heart
                    size={22}
                    className={`transition-all duration-300 ${
                      liked
                        ? "fill-red-500 text-red-500"
                        : "text-gray-400 hover:text-red-500"
                    }`}
                />
                </button>

              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-6">
                <Star className="text-yellow-500 fill-yellow-500" size={18} />

                <span className="font-semibold">
                  4.9
                </span>

                <span className="text-gray-400">
                  (120 Reviews)
                </span>
              </div>

              {/* Job Details */}
                  <div className="grid grid-cols-2 gap-x-8 gap-y-5 mt-8">

                    <div className="flex items-center gap-3">
                      <IndianRupee className="text-green-600" size={20} />
                      <div>
                        <p className="text-xs text-gray-500">Salary</p>
                        <p className="font-semibold">₹12 LPA</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Users className="text-blue-600" size={20} />
                      <div>
                        <p className="text-xs text-gray-500">Applicants</p>
                        <p className="font-semibold">250+</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <MapPin className="text-red-500" size={20} />
                      <div>
                        <p className="text-xs text-gray-500">Location</p>
                        <p className="font-semibold">Bangalore</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock3 className="text-orange-500" size={20} />
                      <div>
                        <p className="text-xs text-gray-500">Posted</p>
                        <p className="font-semibold">2 days ago</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Building2 className="text-blue-600" size={20} />
                      <div>
                        <p className="text-xs text-gray-500">Job Type</p>
                        <p className="font-semibold">Full-Time</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <BriefcaseBusiness className="text-indigo-600" size={20} />
                      <div>
                        <p className="text-xs text-gray-500">Experience</p>
                        <p className="font-semibold">2+ Years</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Star className="text-yellow-500" size={20} />
                      <div>
                        <p className="text-xs text-gray-500">Level</p>
                        <p className="font-semibold">Senior</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Building2 className="text-purple-600" size={20} />
                      <div>
                        <p className="text-xs text-gray-500">Company</p>
                        <p className="font-semibold">10K+ Employees</p>
                      </div>
                    </div>

                  </div>

                    {/* Skills */}
                   <div className="mt-8">
                      <h4 className="font-semibold mb-3 text-gray-700">
                        Required Skills
                      </h4>

                      <div className="flex flex-wrap gap-3">
                        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs shadow-xs">
                          React
                        </span>

                        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs shadow-xs">
                          TypeScript
                        </span>

                        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs shadow-xs">
                          Tailwind CSS
                        </span>

                        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs shadow-xs">
                          Git
                        </span>

                        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs shadow-xs">
                          REST API
                        </span>
                      </div>
                    </div>
                    
                    {/* Apply Button */}
                    <button className="mt-6 w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 hover:scale-[1.02] transition-all duration-300">
                      Apply Now →
                    </button>

                  </div>
                </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;