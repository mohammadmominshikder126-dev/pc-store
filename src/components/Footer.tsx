import { US_SHOWROOMS } from '../data/showroomData';
import { KestrelBrandMark } from './ShowroomIcons';

export function Footer() {
  return (
    <footer id="support" className="bg-[#090A0D] text-[#9BA3B0] py-14 border-t border-[#20242E]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#20242E]">
          <div className="md:col-span-4">
            <div className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.02em] text-white mb-3">
              <KestrelBrandMark className="w-5 h-5 text-white" />
              <span>KESTREL</span>
            </div>
            <p className="text-sm text-[#8C94A3] leading-relaxed max-w-[34ch]">
              American flagship computer showroom and custom workstation assembly lab. Engineered, burned-in, and supported in the United States.
            </p>
          </div>

          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {US_SHOWROOMS.map((room) => (
              <div key={room.city}>
                <div className="text-xs font-semibold text-white mb-1.5">{room.city}</div>
                <p className="text-xs text-[#8C94A3] leading-relaxed">{room.address}</p>
                <p className="text-xs font-mono text-[#E5E7EB] mt-1.5 tabular-nums">{room.phone}</p>
              </div>
            ))}
          </div>

          <div className="md:col-span-3 flex flex-col gap-2 text-xs">
            <div className="font-semibold text-white mb-1">Showroom Policies</div>
            <a href="#systems" className="hover:text-white transition-colors">
              Floor Inventory & Pricing
            </a>
            <a href="#custom-lab" className="hover:text-white transition-colors">
              72-Hour Burn-In Standard
            </a>
            <a href="#showrooms" className="hover:text-white transition-colors">
              Private Bench Reservations
            </a>
            <span className="text-[#8C94A3] pt-1">
              3-Year US On-Site Hardware Warranty
            </span>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6E7687]">
          <span>© 2026 Kestrel Computing Inc. All systems assembled in Austin, TX.</span>
          <span className="font-mono">support@kestrelcomputing.us</span>
        </div>
      </div>
    </footer>
  );
}
