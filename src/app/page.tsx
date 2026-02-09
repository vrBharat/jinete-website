import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Screenshots from "@/components/Screenshots";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark text-white selection:bg-primary/30">
      <Navbar />
      <Hero />
      <Features />
      <Screenshots />

      {/* Solution/How It Works Section */}
      <section
        id="solution"
        className="section-padding py-24 bg-white/5 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />

        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">
            The <span className="text-gradient">Smart Way</span> to Commute
          </h2>
          <p className="text-lg text-white/60">
            Say goodbye to inconsistent public transport and expensive private
            cabs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl shrink-0">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">
                  Verify Your Student ID
                </h3>
                <p className="text-white/60">
                  Upload your college ID to join the exclusive student
                  community.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-xl shrink-0">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Find or Offer a Ride</h3>
                <p className="text-white/60">
                  Enter your route and match with other students traveling the
                  same way.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-xl shrink-0">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Travel & Save</h3>
                <p className="text-white/60">
                  Enjoy a safe journey and split the cost automatically.
                </p>
              </div>
            </div>
          </div>

          <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden glass-card flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 animate-pulse"></div>
            <p className="relative z-10 font-bold text-2xl text-center px-6">
              "Jinete makes my daily commute to university safe and affordable!"
              <br />
              <span className="text-sm font-normal text-white/60 block mt-4">
                - Priya, 2nd Year Student
              </span>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
