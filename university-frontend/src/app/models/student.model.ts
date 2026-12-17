export interface Student {
  id?: number;
  universityId: string;
  name: string;
  // When we create a student we send only { id }, when we read one the server also sends the name
  program: { id?: number; name?: string };
  currentYear: number;
  currentSemester: number;
}
