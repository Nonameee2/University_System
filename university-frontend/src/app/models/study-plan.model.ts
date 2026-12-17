export interface StudyPlan {
  id?: number;

  program: {
    id: number;
    name?: string;
  };

  yearNumber: number;
  semesterNumber: number;

  course: {
    id: number;
    name?: string;
  };
}