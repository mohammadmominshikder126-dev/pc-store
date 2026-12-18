import { Calendar, CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { US_SHOWROOMS } from '../data/showroomData';
import { BenchBooking, ShowroomCity } from '../types/showroom';
import { ShowroomFloorIcon } from './ShowroomIcons';

const BOOKINGS_STORAGE_KEY = 'kestrel_bench_bookings_v1';

const TIME_SLOTS = [
  '11:00 AM Local',
  '1:30 PM Local',
  '4:00 PM Local',
  '5:30 PM Local',
];

const FOCUS_AREAS = [
  'Color-Grading & Reference Displays',
  'Local LLM & Dual-GPU Inference',
  'Acoustic SFF & Studio Silence Testing',
  'Custom Liquid Loop Consultation',
];

export function ShowroomsSection() {
  const [activeCity, setActiveCity] = useState<ShowroomCity>('New York');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [focusArea, setFocusArea] = useState(FOCUS_AREAS[0]);
  const [dateLabel, setDateLabel] = useState('Tomorrow');
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [bookings, setBookings] = useState<BenchBooking[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BenchBooking[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const activeShowroom =
    US_SHOWROOMS.find((s) => s.city === activeCity) || US_SHOWROOMS[0];

  const handleBookSession = (e: FormEvent) => {
    e.preventDefault();
    if (!visitorName.trim() || !visitorEmail.trim() || !visitorEmail.includes('@')) {
      setFormError('Enter your full name and a valid email address to reserve a bench.');
      return;
    }

    setFormError(null);
    const booking: BenchBooking = {
      id: `KST-${Math.floor(1000 + Math.random() * 9000)}`,
      city: activeCity,
      dateLabel,
      timeSlot,
      focusArea,
      visitorName: visitorName.trim(),
      visitorEmail: visitorEmail.trim(),
      createdAt: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };

    setBookings((prev) => [booking, ...prev].slice(0, 3));
    setVisitorName('');
    setVisitorEmail('');
  };

  return (
    <section id="showrooms" className="py-16 lg:py-20 bg-[#0D0F14] border-b border-[#20242E]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#9BA3B0] mb-2">
              Flagship US Locations
            </p>
            <h2
              className="font-display font-bold tracking-[-0.02em] text-white text-2xl sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Test workloads in person before you commit.
            </h2>
          </div>

          {/* City Segmented Switch */}
          <div
            role="tablist"
            aria-label="US Showroom Cities"
            className="inline-flex items-center gap-1 bg-[#111318] p-1 rounded-lg border border-[#232732] self-start md:self-auto"
          >
            {US_SHOWROOMS.map((room) => {
              const active = room.city === activeCity;
              return (
                <button
                  key={room.city}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCity(room.city)}
                  className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1D222D] text-white border border-[#2F3646]'
                      : 'text-[#9BA3B0] hover:text-white border border-transparent'
                  }`}
                >
                  {room.city}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 6 Columns: Selected Showroom Floor Details */}
          <div className="lg:col-span-6 bg-[#111318] border border-[#232732] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#60A5FA]">
                  <ShowroomFloorIcon className="w-4 h-4 text-[#60A5FA]" />
                  <span>{activeShowroom.neighborhood}</span>
                </div>
                <span className="font-mono text-xs text-[#9BA3B0] tabular-nums">
                  {activeShowroom.benchCount} Test Benches
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-white mb-4">
                Kestrel {activeShowroom.city}
              </h3>

              <div className="space-y-2.5 text-sm text-[#A8B0BD] mb-7">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{activeShowroom.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                  <span>{activeShowroom.hours}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[#E5E7EB] tabular-nums">{activeShowroom.phone}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-[#20242E]">
                <div className="text-xs font-medium text-white mb-3">
                  Live Hardware on the {activeShowroom.city} Floor
                </div>
                <ul className="space-y-2.5">
                  {activeShowroom.floorHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-sm text-[#A8B0BD] flex items-start gap-2.5"
                    >
                      <span className="font-mono text-xs text-[#3B82F6] mt-0.5">—</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#20242E] text-xs text-[#8C94A3]">
              Floor Specialist: <span className="font-medium text-white">{activeShowroom.leadEngineer}</span>
            </div>
          </div>

          {/* Right 6 Columns: Private Bench Booking Form */}
          <div className="lg:col-span-6 bg-[#111318] border border-[#232732] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <form onSubmit={handleBookSession} className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-bold text-white mb-1">
                  Book a Private Bench Session
                </h3>
                <p className="text-sm text-[#9BA3B0]">
                  Bring your own project drive or test our calibrated studio suite in {activeCity}.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label htmlFor="booking-date" className="block text-xs font-medium text-[#D1D5DB] mb-1.5">
                    Preferred Day
                  </label>
                  <select
                    id="booking-date"
                    value={dateLabel}
                    onChange={(e) => setDateLabel(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#090A0D] border border-[#252A36] rounded-lg text-white focus:outline-none focus:border-[#3B82F6]"
                  >
                    <option value="Today">Today (Walk-In Hold)</option>
                    <option value="Tomorrow">Tomorrow</option>
                    <option value="This Weekend">This Weekend</option>
                    <option value="Next Week">Next Week</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="booking-slot" className="block text-xs font-medium text-[#D1D5DB] mb-1.5">
                    Bench Window
                  </label>
                  <select
                    id="booking-slot"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#090A0D] border border-[#252A36] rounded-lg text-white focus:outline-none focus:border-[#3B82F6]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="booking-focus" className="block text-xs font-medium text-[#D1D5DB] mb-1.5">
                  Hardware Focus
                </label>
                <select
                  id="booking-focus"
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#090A0D] border border-[#252A36] rounded-lg text-white focus:outline-none focus:border-[#3B82F6]"
                >
                  {FOCUS_AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="visitor-name" className="block text-xs font-medium text-[#D1D5DB] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="visitor-name"
                    type="text"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Jordan Mercer"
                    className="w-full h-10 px-3 text-sm bg-[#090A0D] border border-[#252A36] rounded-lg text-white placeholder:text-[#6E7687] focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>
                <div>
                  <label htmlFor="visitor-email" className="block text-xs font-medium text-[#D1D5DB] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="visitor-email"
                    type="email"
                    value={visitorEmail}
                    onChange={(e) => setVisitorEmail(e.target.value)}
                    placeholder="jordan@studio.us"
                    className="w-full h-10 px-3 text-sm bg-[#090A0D] border border-[#252A36] rounded-lg text-white placeholder:text-[#6E7687] focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>
              </div>

              {formError && (
                <p className="text-xs text-[#F87171] font-medium" role="alert">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Reserve {activeCity} Bench</span>
              </button>
            </form>

            {/* Persisted Reservations List */}
            {bookings.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#20242E] space-y-2.5">
                <div className="text-xs font-medium text-[#9BA3B0]">
                  Your Confirmed Showroom Holds
                </div>
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-start justify-between gap-3 bg-[#090A0D] border border-[#232732] rounded-lg p-3 text-xs"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <div className="font-semibold text-white">
                          {b.city} · {b.dateLabel} at {b.timeSlot}
                        </div>
                        <div className="text-[#9BA3B0] mt-0.5">
                          {b.focusArea} — {b.visitorName}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-[#E5E7EB] shrink-0">{b.id}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
