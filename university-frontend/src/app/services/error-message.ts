/** Turns an HTTP error into a short message the user can understand. */
export function getErrorMessage(error: any, fallback: string): string {
  if (error.status === 0) {
    return 'Cannot reach the server. Is Spring Boot running on port 8080?';
  }
  if (error.status === 401) {
    return 'Please log in again.';
  }
  if (error.status === 403) {
    return 'You do not have permission to do this (ADMIN only).';
  }
  return fallback;
}
