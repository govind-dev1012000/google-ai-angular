
export interface Project {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  progress: number;
  team: string[]; // array of user IDs
}
