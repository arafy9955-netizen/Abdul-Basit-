export default function Classes() {
  const classes = [
    {
      name: "Strength Training",
      description: "Build muscle and increase power with our comprehensive strength programs.",
      duration: "60 min",
      level: "All Levels",
      color: "from-red-500 to-orange-500",
    },
    {
      name: "HIIT Cardio",
      description: "High-intensity interval training for maximum calorie burn and endurance.",
      duration: "45 min",
      level: "Intermediate",
      color: "from-orange-500 to-yellow-500",
    },
    {
      name: "Yoga & Flexibility",
      description: "Improve flexibility, balance, and mental clarity through guided yoga sessions.",
      duration: "60 min",
      level: "All Levels",
      color: "from-green-500 to-teal-500",
    },
    {
      name: "Boxing & Combat",
      description: "Learn boxing techniques while getting an intense full-body workout.",
      duration: "50 min",
      level: "Intermediate",
      color: "from-blue-500 to-indigo-500",
    },
    {
      name: "Spin & Cycling",
      description: "High-energy cycling classes with motivating music and expert instruction.",
      duration: "45 min",
      level: "All Levels",
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Functional Training",
      description: "Real-world movements to improve daily performance and prevent injuries.",
      duration: "55 min",
      level: "All Levels",
      color: "from-pink-500 to-red-500",
    },
  ];

  return (
    <section id="classes" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white mb-4">
            OUR <span className="text-primary">CLASSES</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover a variety of classes designed to challenge and inspire you at every fitness level.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((classItem, index) => (
            <div
              key={index}
              className="group relative bg-dark-lighter rounded-lg overflow-hidden border border-dark-light hover:border-primary transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`h-48 bg-gradient-to-br ${classItem.color} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">{classItem.name}</h3>
                <p className="text-gray-400 mb-4 leading-relaxed">{classItem.description}</p>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <span className="text-primary font-semibold">{classItem.duration}</span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-400">{classItem.level}</span>
                  </div>
                </div>

                <button className="mt-6 w-full bg-primary/10 hover:bg-primary text-primary hover:text-white py-3 rounded-md font-semibold transition-all duration-200">
                  Book Class
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
