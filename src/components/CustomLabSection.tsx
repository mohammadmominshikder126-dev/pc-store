import { Bookmark, Check, RotateCcw, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  CONFIG_CHASSIS,
  CONFIG_CPUS,
  CONFIG_GPUS,
  CONFIG_MEMORY_THERMAL,
} from '../data/showroomData';
import { CustomBuildState, SavedCustomBuild } from '../types/showroom';
import {
  CompactCubeIcon,
  GpuModuleIcon,
  RackNodeIcon,
  SiliconDieIcon,
  ThermalChamberIcon,
  TowerChassisIcon,
} from './ShowroomIcons';

interface CustomLabSectionProps {
  onAddCustomBuild: (buildName: string, specsSummary: string, totalPrice: number) => void;
}

const STORAGE_KEY = 'kestrel_saved_builds_v1';

const DEFAULT_CONFIG: CustomBuildState = {
  chassisId: CONFIG_CHASSIS[0].id,
  cpuId: CONFIG_CPUS[0].id,
  gpuId: CONFIG_GPUS[1].id,
  memoryThermalId: CONFIG_MEMORY_THERMAL[1].id,
};

function ChassisOptionIcon({ id }: { id: string }) {
  if (id === 'chassis-atelier') return <CompactCubeIcon className="w-4 h-4 text-[#9BA3B0]" />;
  if (id === 'chassis-rack') return <RackNodeIcon className="w-4 h-4 text-[#9BA3B0]" />;
  return <TowerChassisIcon className="w-4 h-4 text-[#9BA3B0]" />;
}

export function CustomLabSection({ onAddCustomBuild }: CustomLabSectionProps) {
  const [config, setConfig] = useState<CustomBuildState>(DEFAULT_CONFIG);
  const [buildLabel, setBuildLabel] = useState('Austin Studio Rig 01');
  const [savedBuilds, setSavedBuilds] = useState<SavedCustomBuild[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedCustomBuild[]) : [];
    } catch {
      return [];
    }
  });
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBuilds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedBuilds]);

  const selectedChassis = useMemo(
    () => CONFIG_CHASSIS.find((c) => c.id === config.chassisId) || CONFIG_CHASSIS[0],
    [config.chassisId]
  );
  const selectedCpu = useMemo(
    () => CONFIG_CPUS.find((c) => c.id === config.cpuId) || CONFIG_CPUS[0],
    [config.cpuId]
  );
  const selectedGpu = useMemo(
    () => CONFIG_GPUS.find((c) => c.id === config.gpuId) || CONFIG_GPUS[0],
    [config.gpuId]
  );
  const selectedMemThermal = useMemo(
    () => CONFIG_MEMORY_THERMAL.find((c) => c.id === config.memoryThermalId) || CONFIG_MEMORY_THERMAL[0],
    [config.memoryThermalId]
  );

  const assemblyFee = 250;
  const totalPrice =
    selectedChassis.price +
    selectedCpu.price +
    selectedGpu.price +
    selectedMemThermal.price +
    assemblyFee;

  const estimatedWatts =
    85 + selectedCpu.wattage + selectedGpu.wattage + selectedMemThermal.wattage;

  const estimatedNoise = Math.max(
    19,
    selectedChassis.noiseDba +
      selectedCpu.noiseDba +
      selectedGpu.noiseDba +
      selectedMemThermal.noiseDba
  );

  const specsSummary = `${selectedChassis.label} · ${selectedCpu.label} · ${selectedGpu.label} · ${selectedMemThermal.label}`;

  const handleSaveBuild = () => {
    const cleanName = buildLabel.trim() || `Custom Build ${savedBuilds.length + 1}`;
    const entry: SavedCustomBuild = {
      id: `build-${Date.now()}`,
      name: cleanName,
      config: { ...config },
      totalPrice,
      savedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    };
    setSavedBuilds((prev) => [entry, ...prev].slice(0, 5));
    setSaveNotice(`Saved "${cleanName}"`);
    window.setTimeout(() => setSaveNotice(null), 2500);
  };

  const handleDeleteSaved = (id: string) => {
    setSavedBuilds((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <section id="custom-lab" className="bg-[#090A0D] text-[#F3F4F6] py-16 lg:py-22 border-y border-[#20242E]">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#9BA3B0] mb-2">
              Austin Custom Assembly Lab
            </p>
            <h2
              className="font-display font-bold tracking-[-0.02em] text-white text-2xl sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Configure a bespoke US-built workstation.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setConfig(DEFAULT_CONFIG)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#D1D5DB] hover:text-white bg-[#111318] border border-[#252A36] hover:border-[#3A4152] rounded-lg transition-colors self-start md:self-auto cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Spec</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Component Selection Groups */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Chassis */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-white tracking-wide inline-flex items-center gap-2">
                  <TowerChassisIcon className="w-4 h-4 text-[#9BA3B0]" />
                  <span>01. Chassis Architecture</span>
                </h3>
                <span className="text-xs font-mono text-[#9BA3B0]">CNC Milled</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CONFIG_CHASSIS.map((opt) => {
                  const active = opt.id === config.chassisId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, chassisId: opt.id }))}
                      className={`text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-[#151A25] border-[#3B82F6] text-white'
                          : 'bg-[#111318] border-[#222631] text-[#D1D5DB] hover:border-[#383F50]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <ChassisOptionIcon id={opt.id} />
                        <span className="font-mono text-xs text-[#93C5FD] tabular-nums">
                          ${opt.price.toLocaleString('en-US')}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-white mb-1">{opt.label}</div>
                      <div className="text-xs text-[#9BA3B0] leading-snug">{opt.detail}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Processor */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-white tracking-wide inline-flex items-center gap-2">
                  <SiliconDieIcon className="w-4 h-4 text-[#9BA3B0]" />
                  <span>02. Compute Processor</span>
                </h3>
                <span className="text-xs font-mono text-[#9BA3B0]">Delidded & Tested</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CONFIG_CPUS.map((opt) => {
                  const active = opt.id === config.cpuId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, cpuId: opt.id }))}
                      className={`text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-[#151A25] border-[#3B82F6] text-white'
                          : 'bg-[#111318] border-[#222631] text-[#D1D5DB] hover:border-[#383F50]'
                      }`}
                    >
                      <div className="text-sm font-semibold text-white mb-1">{opt.label}</div>
                      <div className="text-xs text-[#9BA3B0] mb-3 leading-snug">{opt.detail}</div>
                      <div className="font-mono text-xs text-[#93C5FD] tabular-nums">
                        ${opt.price.toLocaleString('en-US')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Graphics */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-white tracking-wide inline-flex items-center gap-2">
                  <GpuModuleIcon className="w-4 h-4 text-[#9BA3B0]" />
                  <span>03. Graphics Acceleration</span>
                </h3>
                <span className="text-xs font-mono text-[#9BA3B0]">PCIe 5.0 Validated</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CONFIG_GPUS.map((opt) => {
                  const active = opt.id === config.gpuId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, gpuId: opt.id }))}
                      className={`text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-[#151A25] border-[#3B82F6] text-white'
                          : 'bg-[#111318] border-[#222631] text-[#D1D5DB] hover:border-[#383F50]'
                      }`}
                    >
                      <div className="text-sm font-semibold text-white mb-1">{opt.label}</div>
                      <div className="text-xs text-[#9BA3B0] mb-3 leading-snug">{opt.detail}</div>
                      <div className="font-mono text-xs text-[#93C5FD] tabular-nums">
                        ${opt.price.toLocaleString('en-US')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Memory & Thermal Loop */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-white tracking-wide inline-flex items-center gap-2">
                  <ThermalChamberIcon className="w-4 h-4 text-[#9BA3B0]" />
                  <span>04. Memory, Storage & Thermal Loop</span>
                </h3>
                <span className="text-xs font-mono text-[#9BA3B0]">72h Pressure Test</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CONFIG_MEMORY_THERMAL.map((opt) => {
                  const active = opt.id === config.memoryThermalId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, memoryThermalId: opt.id }))}
                      className={`text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-[#151A25] border-[#3B82F6] text-white'
                          : 'bg-[#111318] border-[#222631] text-[#D1D5DB] hover:border-[#383F50]'
                      }`}
                    >
                      <div className="text-sm font-semibold text-white mb-1">{opt.label}</div>
                      <div className="text-xs text-[#9BA3B0] mb-3 leading-snug">{opt.detail}</div>
                      <div className="font-mono text-xs text-[#93C5FD] tabular-nums">
                        ${opt.price.toLocaleString('en-US')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Live Architectural Spec Sheet */}
          <div className="lg:col-span-5 bg-[#111318] border border-[#232732] rounded-xl p-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#20242E]">
              <div>
                <div className="text-xs text-[#9BA3B0]">Live Build Manifest</div>
                <h3 className="font-display text-lg font-semibold text-white mt-0.5">
                  Austin Custom Specification
                </h3>
              </div>
              <span className="font-mono text-xs text-[#93C5FD] tabular-nums">
                4–5 Day Build
              </span>
            </div>

            {/* Build Name Input */}
            <div className="mt-4 mb-5">
              <label htmlFor="custom-build-name" className="block text-xs text-[#9BA3B0] mb-1.5">
                Build Label
              </label>
              <input
                id="custom-build-name"
                type="text"
                value={buildLabel}
                onChange={(e) => setBuildLabel(e.target.value)}
                maxLength={40}
                className="w-full h-10 px-3 text-sm bg-[#090A0D] border border-[#252A36] rounded-lg text-white focus:outline-none focus:border-[#3B82F6]"
              />
            </div>

            {/* Tabular Component Breakdown */}
            <div className="divide-y divide-[#20242E] border-y border-[#20242E] text-xs mb-5">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-[#9BA3B0]">Chassis</span>
                <span className="font-mono text-white text-right">{selectedChassis.label}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-[#9BA3B0]">Processor</span>
                <span className="font-mono text-white text-right">{selectedCpu.label}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-[#9BA3B0]">Graphics</span>
                <span className="font-mono text-white text-right">{selectedGpu.label}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-[#9BA3B0]">Memory & Loop</span>
                <span className="font-mono text-white text-right">{selectedMemThermal.label}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-[#9BA3B0]">72h Burn-In & Calibration</span>
                <span className="font-mono text-white tabular-nums">${assemblyFee}</span>
              </div>
            </div>

            {/* Acoustic & Power Telemetry Estimates */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-[#090A0D] border border-[#20242E] rounded-lg p-3">
                <div className="text-[11px] text-[#9BA3B0]">Peak Draw / PSU</div>
                <div className="font-mono text-sm font-semibold text-white tabular-nums mt-0.5">
                  {estimatedWatts} W · 1300W Plat
                </div>
              </div>
              <div className="bg-[#090A0D] border border-[#20242E] rounded-lg p-3">
                <div className="text-[11px] text-[#9BA3B0]">Load Acoustic Floor</div>
                <div className="font-mono text-sm font-semibold text-white tabular-nums mt-0.5">
                  {estimatedNoise} dBA @ 1m
                </div>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="flex items-end justify-between gap-4 mb-4">
              <div>
                <div className="text-xs text-[#9BA3B0]">Estimated Total</div>
                <div className="font-mono text-2xl font-semibold text-white tabular-nums">
                  ${totalPrice.toLocaleString('en-US')}
                </div>
              </div>
              {saveNotice && (
                <span className="text-xs text-[#93C5FD] font-medium">{saveNotice}</span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleSaveBuild}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#E5E7EB] bg-[#181C24] hover:bg-[#232834] border border-[#2D3443] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Bookmark className="w-4 h-4" aria-hidden="true" />
                <span>Save Spec</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onAddCustomBuild(
                    buildLabel.trim() || 'Kestrel Custom Build',
                    specsSummary,
                    totalPrice
                  )
                }
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Add Custom Build to Bag</span>
              </button>
            </div>

            {/* Saved Builds List */}
            {savedBuilds.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#20242E]">
                <div className="text-xs font-medium text-[#9BA3B0] mb-2.5">
                  Saved Configurations ({savedBuilds.length})
                </div>
                <div className="space-y-2">
                  {savedBuilds.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 bg-[#090A0D] border border-[#20242E] rounded-lg px-3 py-2"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setConfig(item.config);
                          setBuildLabel(item.name);
                        }}
                        className="text-left min-w-0 flex-1 cursor-pointer group"
                      >
                        <div className="text-xs font-medium text-white group-hover:text-[#93C5FD] truncate">
                          {item.name}
                        </div>
                        <div className="text-[11px] font-mono text-[#9BA3B0] tabular-nums">
                          ${item.totalPrice.toLocaleString('en-US')} · {item.savedAt}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSaved(item.id)}
                        className="p-1.5 text-[#9BA3B0] hover:text-white rounded-md cursor-pointer"
                        aria-label={`Delete saved build ${item.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
