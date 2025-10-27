export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-lighter to-dark z-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNGRjZCMzUiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-none tracking-tight">
            TRANSFORM
            <br />
            <span className="text-primary">YOUR BODY</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto font-light">
            Unleash your potential with world-class training, cutting-edge equipment, 
            and expert guidance. Your fitness journey starts here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <a 
              href="#pricing"
              className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-md font-bold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-primary/50"
            >
              Start Your Journey
            </a>
            <a 
              href="#classes"
              className="border-2 border-white hover:border-primary text-white hover:text-primary px-8 py-4 rounded-md font-bold text-lg transition-all duration-200 transform hover:scale-105"
            >
              Explore Classes
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-16 max-w-4xl mx-auto">
            <div className="space-y-2">
              <div className="font-display text-4xl sm:text-5xl text-primary">500+</div>
              <div className="text-gray-400 text-sm sm:text-base">Active Members</div>
            </div>
            <div className="space-y-2">
              <div className="font-display text-4xl sm:text-5xl text-primary">15+</div>
              <div className="text-gray-400 text-sm sm:text-base">Expert Trainers</div>
            </div>
            <div className="space-y-2">
              <div className="font-display text-4xl sm:text-5xl text-primary">50+</div>
              <div className="text-gray-400 text-sm sm:text-base">Classes Weekly</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-primary" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
}
