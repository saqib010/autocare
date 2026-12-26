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

/** The gallery appears once this list has entries. */
export const projects: Project[] = [];
