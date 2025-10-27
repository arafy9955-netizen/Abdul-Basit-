export default function Trainers() {
  const trainers = [
    {
      name: "Marcus Johnson",
      specialty: "Strength & Conditioning",
      experience: "10+ years",
      certifications: "NASM-CPT, CSCS",
    },
    {
      name: "Sarah Chen",
      specialty: "Yoga & Wellness",
      experience: "8+ years",
      certifications: "RYT-500, Wellness Coach",
    },
    {
      name: "David Martinez",
      specialty: "HIIT & Cardio",
      experience: "7+ years",
      certifications: "ACE-CPT, Nutrition Specialist",
    },
    {
      name: "Emily Roberts",
      specialty: "Boxing & Combat",
      experience: "9+ years",
      certifications: "Boxing Coach, NASM-CPT",
    },
  ];

  return (
    <section id="trainers" className="py-20 bg-dark-lighter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white mb-4">
            MEET OUR <span className="text-primary">TRAINERS</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Expert coaches committed to helping you reach your full potential.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <div
              key={index}
              className="group bg-dark rounded-lg overflow-hidden border border-dark-light hover:border-primary transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-80 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-primary/40 flex items-center justify-center">
                    <span className="text-4xl font-display text-white">{trainer.name.charAt(0)}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{trainer.name}</h3>
                <p className="text-primary font-semibold mb-3">{trainer.specialty}</p>
                
                <div className="space-y-2 text-sm text-gray-400">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                    {trainer.experience} experience
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                    {trainer.certifications}
                  </div>
                </div>

                <button className="mt-6 w-full bg-primary/10 hover:bg-primary text-primary hover:text-white py-2 rounded-md font-semibold transition-all duration-200 text-sm">
                  Book Session
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
