"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomLoader = void 0;
class CustomLoader {
    apiUrl;
    constructor(apiUrl) {
        this.apiUrl = apiUrl;
    }
    async load() {
        try {
            // Step 1: Fetch data from API
            const response = await fetch(this.apiUrl);
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }
            // Step 2: Convert response into JSON
            const employees = await response.json();
            // Step 3: Convert API data into Documents
            const documents = employees.map((employee) => {
                return {
                    pageContent: `Name: ${employee.name}, Department: ${employee.department}, Role: ${employee.role}`,
                    metadata: {
                        source: "company-api",
                        employeeId: employee.id
                    }
                };
            });
            return documents;
        }
        catch (error) {
            if (error instanceof Error) {
                throw new Error(`Custom Loader Failed: ${error.message}`);
            }
            throw error;
        }
    }
}
exports.CustomLoader = CustomLoader;
