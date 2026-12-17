1. Application Links:

    * Live Web Application Hosting URL: https://d424-software-engineering-capstone-w1ox.onrender.com/
    
    * GitLab Repository URL: [https://gitlab.com/wgu-gitlab-environment/student-repos/jcoll137/d424-software-engineering-capstone/-/tree/working_branch?ref_type=heads](https://github.com/anoSpark/ai-sentiment-dashboard)

2.  User Guide:

This user guide is to help outline the steps required for a administrator to download, configure, and maintain the application.
    
    * Prerequisites: 
        * Node.js (v18 or higher) installed on local machine.
        * Running PostgreSQL database.
        * A valid Google Gemini API Key.
    
    * Installation steps:
        1. Clone the repository from GitLab to the local machine.
        2. Open the project folder in terminal or IDE.
        3. Run 'npm install' to download all required dependencies.

    * Evironment Configuration:
        1. In the root directory of the project, create a file named '.env'.
        2. Inside the file, add the following variables (replacing placeholder text with actual credentials):
            * DATABASE_URL=postgresql://[user]:[password]@[host]:[port]/[database]?sslmode=require
            * GEMINI_API_KEY=[Google_API_Key]
            * PORT=3000
    
    * Running the Application:
        1. Run 'npm start' or node 'server.js'
        2. Access the web application by going to: 'http://localhost:3000'.

    * Running Maintenance Tests:
        1. To verify the working order of the application, run 'npm test' in the terminal to execute the Jest unit testing suite.

3. Guide for Running the Application:

This guide instructs end users on how to utilize the dashboard to track customer sentiment.
    
    * Accessing the Dashboard: Navigate to the live URL provided above using any modern web browser.
    
    * Logging a New Review:
        1. Locate the "Log a New Review" form on the left side of the screen.
        2. Enter the customer details in both the name and review text fields.
        3. Click 'Submit Data'. The system will process the text and populate the data into the table.
    
    * Searching and Filtering:
        1. Locate the "Search Records" bar.
        2. Type any name, sentiment, or keyword. The dashboard will filter the results.
    
    * Generating Reports:
        1. Click the "Generate CSV Report" Button in the top right of the dashboard.
        2. A formatted CSV file is generated to display all dashboard records and downloaded.
    
    * Deleting Records:
        1. Locate the specific review in the dashboard and click the red "Delete" button.
        2. Confirm on the prompt that pops up to permanently remove the record from the dashboard.

    * Editing Records:
        1. Locate the specific review in the dashboard and click the yellow "Edit" button.
        2. In the first prompt that appears, you can edit the customer's name. Click "Ok" to confirm or "Cancel" to leave it unchanged.
        3. In the second prompt that appears, you can edit the customer's Review. Click "Ok" to confirm or "Cancel" to leave it unchanged.

