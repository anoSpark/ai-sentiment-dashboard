# AI Customer Sentiment Dashboard

A full-stack CRUD web application that logs customer reviews and uses the **Google Gemini API** to automatically analyze and classify customer sentiment. Built with Node.js, Express, and PostgreSQL, and deployed on Render.

**Live Application:** [https://d424-software-engineering-capstone-w1ox.onrender.com/](https://d424-software-engineering-capstone-w1ox.onrender.com/)

## Tech Stack
* **Backend:** Node.js (v18+), Express
* **Database:** PostgreSQL
* **AI Integration:** Google Gemini API
* **Testing:** Jest
* **Hosting:** Render (with automated SSL)

## Key Features
* **Automated Sentiment Analysis:** Submits customer reviews to the Google Gemini API and stores the generated sentiment alongside the record.
* **Full CRUD Operations:** Log, edit, and delete customer reviews directly from the dashboard.
* **Real-Time Search & Filtering:** Filter stored records by customer name, sentiment, or keyword.
* **CSV Export:** Generate and download a formatted CSV report of all dashboard records.

## Local Setup

### Prerequisites
* Node.js (v18 or higher)
* PostgreSQL database
* Google Gemini API key

### Installation
1. Clone the repository:
   git clone [https://github.com/anoSpark/ai-sentiment-dashboard.git](https://github.com/anoSpark/ai-sentiment-dashboard.git)
   cd ai-sentiment-dashboard

2. Install dependencies:
   npm install

3. Create a .env file in the project root with your credentials:
   DATABASE_URL=postgresql://[user]:[password]@[host]:[port]/[database]?sslmode=require
   GEMINI_API_KEY=[your_gemini_api_key]
   PORT=3000

4. Start the server:
   npm start

5. Open http://localhost:3000 in your browser.

6. To run the Jest unit testing suite to verify core application logic:
   npm test
