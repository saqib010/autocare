export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

/** The team section appears once this list has entries. */
export const team: TeamMember[] = [];
