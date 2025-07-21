// components/UrgentRequests.jsx
import { FaTint, FaMapMarkerAlt, FaClock, FaArrowRight } from "react-icons/fa";

const urgentRequests = [
  {
    id: 1,
    name: "Rakib Hossain",
    location: "Dhaka Medical",
    bloodGroup: "O+",
    time: "Within 4 hours",
  },
  {
    id: 2,
    name: "Shanta Akter",
    location: "Chittagong Maa O Shishu Hospital",
    bloodGroup: "A-",
    time: "Within 6 hours",
  },
  {
    id: 3,
    name: "Mohammad Ali",
    location: "Rajshahi Medical College",
    bloodGroup: "B+",
    time: "Today Evening",
  },
];

const UrgentRequests = () => {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-4xl font-bold text-red-600 mb-6">Urgent Blood Requests</h2>
      <p className="text-gray-700 text-lg max-w-2xl mx-auto mb-12">
        These patients need your help immediately. If you're a match, please consider donating now.
      </p>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {urgentRequests.map((req) => (
          <div key={req.id} className="bg-red-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <div className="text-rose-600 text-3xl mb-4">
              <FaTint />
            </div>
            <h3 className="text-xl font-semibold">{req.name}</h3>
            <p className="text-gray-700 flex items-center justify-center gap-2 mt-2">
              <FaMapMarkerAlt /> {req.location}
            </p>
            <p className="text-gray-700 flex items-center justify-center gap-2 mt-1">
              <FaClock /> {req.time}
            </p>
            <p className="text-xl font-bold text-rose-600 mt-2">{req.bloodGroup}</p>
            <button className="mt-4 inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-md transition">
              Donate Now <FaArrowRight />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UrgentRequests;
