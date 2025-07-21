import { motion } from "framer-motion";

const donors = [
  {
    id: 1,
    name: "Sadia Islam",
    image: "/donors/sadia.jpg",
    donations: 7,
  },
  {
    id: 2,
    name: "Rafiul Hasan",
    image: "/donors/rafiul.jpg",
    donations: 3, // স্কিপ হবে
  },
  {
    id: 3,
    name: "Mehedi Rahman",
    image: "/donors/mehedi.jpg",
    donations: 6,
  },
  {
    id: 4,
    name: "Tania Akter",
    image: "/donors/tania.jpg",
    donations: 9,
  },
];

const topDonors = donors.filter((donor) => donor.donations >= 5);
const cardWidth = 224;

const TopBadgeDonors = () => {
  const totalWidth = topDonors.length * cardWidth * 2;

  return (
    <section className="py-14 bg-white relative overflow-hidden">
      <h2 className="text-3xl font-bold text-center text-rose-600 mb-6">
        Top Donor Badge Earners
      </h2>
      <p className="text-center text-gray-600 mb-10 max-w-xl mx-auto">
        These amazing individuals have donated 5 or more times and earned their Top Donor badge!
      </p>

      {/* Left fade overlay */}
      <div
        className="pointer-events-none absolute top-0 left-0 h-full w-24 z-20"
        style={{
          background:
            "linear-gradient(to right, white 0%, transparent 100%)",
        }}
      />

      {/* Right fade overlay */}
      <div
        className="pointer-events-none absolute top-0 right-0 h-full w-24 z-20"
        style={{
          background:
            "linear-gradient(to left, white 0%, transparent 100%)",
        }}
      />

      <motion.div
        className="flex"
        style={{ width: totalWidth }}
        animate={{ x: [-totalWidth / 2, 0] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          },
        }}
      >
        {topDonors.map((donor) => (
          <DonorCard key={donor.id} donor={donor} />
        ))}
        {topDonors.map((donor) => (
          <DonorCard key={donor.id + "-duplicate"} donor={donor} />
        ))}
      </motion.div>
    </section>
  );
};

const DonorCard = ({ donor }) => (
  <div className="bg-rose-100 shadow-md rounded-xl p-5 text-center relative mr-6 w-56 flex-shrink-0">
    <img
      src={donor.image}
      alt={donor.name}
      className="w-24 h-24 mx-auto rounded-full border-4 border-rose-500 object-cover"
    />
    <h3 className="text-xl font-semibold mt-4">{donor.name}</h3>
    <p className="text-gray-600">Donated {donor.donations} times</p>

    <span className="absolute top-4 right-4 bg-yellow-400 text-white px-2 py-1 text-xs rounded-full">
      🏅 Top Donor
    </span>
  </div>
);

export default TopBadgeDonors;
