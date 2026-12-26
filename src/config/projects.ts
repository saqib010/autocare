/** Projects shown in the gallery. */
export const projectCategories = ['All', 'Maintenance', 'Repair', 'Diagnostics', 'Body & Detail'] as const;
export type ProjectCategory = Exclude<(typeof projectCategories)[number], 'All'>;

export interface Project {
  id: string;
  vehicle: string;
  service: string;
  description: string;
  category: ProjectCategory;
  image: string;
  /** Real "before" photo (name in /public/images). */
  beforeImage?: string;
  /** Builds the "before" view by dulling the same photo. */
  sameShotBefore?: boolean;
  alt: string;
}

export const projects: Project[] = [
  { id: 'corolla', vehicle: 'Toyota Corolla', service: 'Engine maintenance', category: 'Maintenance', image: 'project-corolla', alt: 'Fluid service being carried out in an engine bay', description: 'Service at the 60,000 km mark: oil, filters, spark plugs, throttle body cleaning and coolant check before summer.' },
  { id: 'civic', vehicle: 'Honda Civic', service: 'Suspension repair', category: 'Repair', image: 'project-civic', alt: 'Suspension components being worked on beneath a car', description: 'Front-end knock from broken roads traced to worn links and lower-arm bushes, replaced and road tested.' },
  { id: 'swift', vehicle: 'Suzuki Swift', service: 'Brake service', category: 'Repair', image: 'project-swift', alt: 'Brake disc and calliper on a raised car', description: 'Squeal in city traffic: front pads replaced, discs measured, callipers cleaned and fluid renewed.' },
  { id: 'fortuner', vehicle: 'Toyota Fortuner', service: 'AC repair', category: 'Repair', image: 'project-fortuner', alt: 'Pressure gauges used for air-conditioning testing', description: 'Weak rear cooling in peak summer: pressure tested, leak repaired, condenser washed and gas recharged.' },
  { id: 'city', vehicle: 'Honda City', service: 'Denting & painting', category: 'Body & Detail', image: 'project-city', sameShotBefore: true, alt: 'Technician finishing a car in a paint booth', description: 'Door and bumper damage from a traffic knock: panel straightening, primer and colour-matched paint.' },
  { id: 'yaris', vehicle: 'Toyota Yaris', service: 'Complete maintenance', category: 'Maintenance', image: 'project-yaris', alt: 'Engine oil being poured during a service', description: 'Periodic service with oil, filters, brakes, battery and tyre checks ahead of motorway travel.' },
  { id: 'sportage', vehicle: 'Kia Sportage', service: 'Diagnostic inspection', category: 'Diagnostics', image: 'project-sportage', alt: 'SUV in the workshop for inspection', description: 'Intermittent check-engine light investigated through live scan data and a multi-point inspection.' },
  { id: 'tucson', vehicle: 'Hyundai Tucson', service: 'Detailing', category: 'Body & Detail', image: 'project-tucson', sameShotBefore: true, alt: 'Machine polisher correcting paintwork', description: 'Dust and hard-water marks removed: decontamination, machine polish, interior clean and protective coat.' },
];
