
import type { Document } from "../types/document.js";

// API response ka structure
interface Employee {
  id: number;
  name: string;
  department: string;
  role: string;
}

export class CustomLoader {
  constructor(private apiUrl: string) {}

  async load(): Promise<Document[]> {
    try {
      // Step 1: Fetch data from API
      const response = await fetch(this.apiUrl);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      // Step 2: Convert response into JSON
      const employees: Employee[] = await response.json();

      // Step 3: Convert API data into Documents
      const documents: Document[] = employees.map((employee) => {
        return {
          pageContent: `Name: ${employee.name}, Department: ${employee.department}, Role: ${employee.role}`,

          metadata: {
            source: "company-api",
            employeeId: employee.id
          }
        };
      });

      return documents;

    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Custom Loader Failed: ${error.message}`);
      }

      throw error;
    }
  }
}
