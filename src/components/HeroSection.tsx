import { ArrowRight, MapPin } from 'lucide-react';
import { ShowroomImage } from './ShowroomImage';
import {
  DispatchBoxIcon,
  PrecisionShieldIcon,
  ShowroomFloorIcon,
  ThermalChamberIcon,
} from './ShowroomIcons';

export function HeroSection() {
  return (
    <section id="top" className="bg-[#090A0D] border-b border-[#20242E]">
      <div className="max-w-[1280px] mx-auto px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Focal Editorial Headline & Direct Routes */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#9BA3B0] mb-4">
                Austin · New York SoHo · Seattle
              </p>

              <h1
                className="font-display font-bold tracking-[-0.03em] text-white leading-[1.06] mb-5"
                style={{ fontSize: 'clamp(2.35rem, 3.9vw, 3.6rem)', textWrap: 'balance' }}
              >
                Precision computing, built to touch.
              </h1>

              <p className="text-base text-[#A8B0BD] leading-relaxed max-w-[44ch] mb-8">
                A flagship American computer showroom engineered for creators, AI researchers, and studios. Test calibrated workstations, acoustic SFF rigs, and reference displays on the floor before you order.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#systems"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090A0D]"
                >
                  <span>Explore Floor Systems</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#showrooms"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#E5E7EB] bg-[#111318] hover:bg-[#1A1E26] border border-[#282D3A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <MapPin className="w-4 h-4 text-[#9BA3B0]" aria-hidden="true" />
                  <span>Book Showroom Bench</span>
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#20242E] flex items-center justify-between gap-4 text-xs text-[#8C94A3]">
              <span>Every tower stress-tested in Austin, TX</span>
              <a
                href="#custom-lab"
                className="font-medium text-white hover:text-[#60A5FA] underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Open Custom Lab
              </a>
            </div>
          </div>

          {/* Right Column: Stretched Architectural Flagship Photograph */}
          <div className="lg:col-span-7">
            <div className="relative h-[320px] sm:h-[400px] lg:h-full lg:min-h-[460px] rounded-xl overflow-hidden border border-[#252A36] bg-[#111318]">
              <ShowroomImage
                src="/src/assets/images/hero_showroom_flagship_1797596373869.jpg"
                alt="Kestrel Computing flagship showroom floor in New York SoHo featuring travertine display tables and matte workstations"
                visualType="photo"
                className="lg:h-full object-cover brightness-[0.94] contrast-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip with Custom Geometric Icons */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#222631] bg-[#111318] rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-[#222631]">
          <div className="p-5 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-[#171B24] border border-[#272C38] flex items-center justify-center text-[#E5E7EB] shrink-0">
              <ShowroomFloorIcon className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="font-mono text-lg font-semibold text-white tabular-nums">3 US Floors</div>
              <div className="text-xs text-[#9BA3B0] mt-0.5">Austin, SoHo NYC & Seattle</div>
            </div>
          </div>

          <div className="p-5 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-[#171B24] border border-[#272C38] flex items-center justify-center text-[#E5E7EB] shrink-0">
              <ThermalChamberIcon className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="font-mono text-lg font-semibold text-white tabular-nums">72-Hour Burn-In</div>
              <div className="text-xs text-[#9BA3B0] mt-0.5">Thermal & acoustic certification</div>
            </div>
          </div>

          <div className="p-5 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-[#171B24] border border-[#272C38] flex items-center justify-center text-[#E5E7EB] shrink-0">
              <DispatchBoxIcon className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="font-mono text-lg font-semibold text-white tabular-nums">2-Hour Pickup</div>
              <div className="text-xs text-[#9BA3B0] mt-0.5">Ready at local showroom desk</div>
            </div>
          </div>

          <div className="p-5 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-[#171B24] border border-[#272C38] flex items-center justify-center text-[#E5E7EB] shrink-0">
              <PrecisionShieldIcon className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="font-mono text-lg font-semibold text-white tabular-nums">3-Year On-Site</div>
              <div className="text-xs text-[#9BA3B0] mt-0.5">Direct US hardware support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
