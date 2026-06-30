import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import SearchBar from "../../components/SearchBar/SearchBar";
import CategoryCard from "../../components/CategoryCard/CategoryCard";
import JobCard from "../../components/JobCard/JobCard";
import FreelancerCard from "../../components/FreelancerCard/FreelancerCard";
import CompanyCard from "../../components/CompanyCard/CompanyCard";

function Home() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Search */}
      <SearchBar />

      {/* Categories */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Popular Categories
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

            <CategoryCard title="Web Development" />
            <CategoryCard title="UI/UX Design" />
            <CategoryCard title="Python" />
            <CategoryCard title="Java" />
            <CategoryCard title="React" />
            <CategoryCard title="AI & ML" />
            <CategoryCard title="Mobile Apps" />
            <CategoryCard title="Cloud Computing" />

          </div>

        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Featured Jobs
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            <JobCard
              title="Frontend Developer"
              company="Google"
              location="Bangalore"
              salary="₹12 LPA"
              skills={["React", "TypeScript", "Tailwind CSS"]}
            />

            <JobCard
              title="Backend Developer"
              company="Microsoft"
              location="Hyderabad"
              salary="₹15 LPA"
              skills={["Python", "FastAPI", "MySQL"]}
            />

            <JobCard
              title="Full Stack Developer"
              company="Amazon"
              location="Pune"
              salary="₹18 LPA"
              skills={["React", "Node.js", "MongoDB"]}
            />

          </div>

        </div>
      </section>

      {/* Top Freelancers */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-4">
            Top Freelancers
          </h2>

          <p className="text-center text-gray-600 mb-12">
            Meet our highest-rated professionals ready to work on your next project.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">

            <FreelancerCard
              name="Rahul Sharma"
              role="Full Stack Developer"
              rating={4.9}
              location="Pune"
              hourlyRate="₹600"
              skills={["React", "FastAPI", "MySQL"]}
              available={true}
            />

            <FreelancerCard
              name="Priya Patel"
              role="UI/UX Designer"
              rating={4.8}
              location="Mumbai"
              hourlyRate="₹550"
              skills={["Figma", "Adobe XD", "Photoshop"]}
              available={true}
            />

            <FreelancerCard
              name="Amit Kumar"
              role="Backend Developer"
              rating={4.9}
              location="Hyderabad"
              hourlyRate="₹700"
              skills={["Python", "FastAPI", "PostgreSQL"]}
              available={false}
            />

            <FreelancerCard
              name="Sneha Joshi"
              role="Mobile App Developer"
              rating={5.0}
              location="Bangalore"
              hourlyRate="₹800"
              skills={["Flutter", "Firebase", "Dart"]}
              available={true}
            />

          </div>

        </div>
      </section>

      {/* Featured Companies */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-4xl font-bold text-center mb-4">
              Featured Companies
            </h2>

            <p className="text-center text-gray-600 mb-12">
              Discover companies actively hiring talented freelancers and developers.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                <CompanyCard
                  company="Google"
                  location="Bangalore"
                  rating={4.9}
                  jobs={120}
                  employees="50K+"
                />

                <CompanyCard
                  company="Microsoft"
                  location="Hyderabad"
                  rating={4.8}
                  jobs={95}
                  employees="220K+"
                />

                <CompanyCard
                  company="Amazon"
                  location="Pune"
                  rating={4.9}
                  jobs={140}
                  employees="1.5M+"
                />

                <CompanyCard
                  company="Infosys"
                  location="Mysuru"
                  rating={4.7}
                  jobs={80}
                  employees="300K+"
                />

            </div>

          </div>
        </section>

    </>
  );
}

export default Home;