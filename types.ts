
export type RoleType = 'Designer' | 'Developer' | 'Marketer';

export interface Role {
  type: RoleType;
  count: number;
}

export interface RevenueSplit {
  role: RoleType;
  percentage: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: RoleType;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  budget: number;
  roles: Role[];
  revenueSplit: RevenueSplit[];
  team: TeamMember[];
}
