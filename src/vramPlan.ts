export interface MkwGpuProfile {
  astcMode: "BC3" | "Native";
  peakVramGb: number;
  vsync: "FIFO_Relaxed";
}

export function planForVram(vramGb: number): MkwGpuProfile {
  return vramGb < 12
    ? { astcMode: "BC3", peakVramGb: 6.6, vsync: "FIFO_Relaxed" }
    : { astcMode: "Native", peakVramGb: 9.2, vsync: "FIFO_Relaxed" };
}
