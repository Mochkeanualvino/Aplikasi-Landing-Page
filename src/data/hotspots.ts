export interface HotspotData {
  id: string;
  x: number; // percent
  y: number; // percent
  title: string;
  subtitle: string;
  value: string;
  description: string;
  color: 'blue' | 'red' | 'purple';
}

export const hotspots: HotspotData[] = [
  {
    id: 'engine',
    x: 42,
    y: 48,
    title: 'POWER UNIT',
    subtitle: 'F163CE • V6 Hybrid',
    value: '830 CV',
    description: '3.0L Twin-Turbo 120° V6 coupled with a rear-mounted MGU-K electric motor, derived directly from Formula 1 technology.',
    color: 'red',
  },
  {
    id: 'aero',
    x: 18,
    y: 55,
    title: 'ACTIVE AERO',
    subtitle: 'Tea Tray Front Wing',
    value: '360 kg',
    description: 'Revolutionary front tea tray generates massive downforce without drag penalty. Active rear spoiler balances every apex.',
    color: 'blue',
  },
  {
    id: 'chassis',
    x: 68,
    y: 62,
    title: 'CHASSIS',
    subtitle: 'Aluminum Space Frame',
    value: '1,470 kg',
    description: 'Lightweight aluminum architecture with carbon fiber elements. Torsional rigidity +10% over previous berlinetta V8.',
    color: 'purple',
  },
  {
    id: 'wheels',
    x: 82,
    y: 70,
    title: 'FORGED WHEELS',
    subtitle: 'Carbon Ceramic Brakes',
    value: '20"',
    description: 'Michelin Pilot Sport Cup 2R tires wrapped around forged alloys. CCM-R carbon ceramic brakes stop from 200→0 in 107m.',
    color: 'blue',
  },
];
