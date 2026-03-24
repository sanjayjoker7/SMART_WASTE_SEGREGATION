import { useNavigate } from "react-router-dom";
import { ArrowRight, Recycle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0b1512] text-white">
      <div className="absolute inset-0">
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-24 w-96 h-96 rounded-full bg-lime-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.15),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(132,204,22,0.12),transparent_40%),radial-gradient(circle_at_50%_80%,rgba(34,197,94,0.12),transparent_45%)]" />
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="flex items-center justify-between px-6 md:px-12 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-400/20 flex items-center justify-center">
              <Recycle className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <div className="text-lg font-semibold tracking-wide">SmartWaste</div>
              <div className="text-xs text-emerald-100/70">IoT Segregation System</div>
            </div>
          </div>

          <Button
            className="bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
            onClick={() => navigate("/login")}
          >
            Sign In
          </Button>
        </header>

        <main className="px-6 md:px-12 lg:px-20 pb-16 flex-1 flex items-center text-center">
          <section className="w-full pt-12">
            <div className="mx-auto flex flex-col items-center">
              <p className="text-sm uppercase tracking-[0.2em] text-emerald-200/80">
                Clean Cities, Smarter Bins
              </p>
              <h1 className="mt-4 text-4xl md:text-6xl font-black leading-tight max-w-5xl">
                Automated Waste Segregation with Real-Time Insights
              </h1>
              <p className="mt-5 text-base md:text-lg text-emerald-50/80 max-w-2xl">
                Monitor fill levels, classify waste instantly, and keep your
                operations in sync across every smart bin in the city.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button
                  className="bg-emerald-400 text-emerald-950 hover:bg-emerald-300 h-12 px-6 text-base"
                  onClick={() => navigate("/login")}
                >
                  Open Sign In
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <div className="h-12 px-6 rounded-xl border border-emerald-200/30 flex items-center text-emerald-100/80">
                  Secure admin access only
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Landing;
