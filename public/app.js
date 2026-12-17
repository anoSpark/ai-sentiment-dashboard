let allReviews = [];

// Fetch data from our backend API
async function fetchReviews() {
    const response = await fetch('/api/reviews');
    allReviews = await response.json();
    renderTable(allReviews);
}

// Render the data into the HTML table
function renderTable(data) {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = ''; 

    data.forEach(review => {
        const row = document.createElement('tr');
        const dateStr = new Date(review.date || review.review_date).toLocaleString();
        
        row.innerHTML = `
            <td>${review.id}</td>
            <td>${dateStr}</td>
            <td>${review.customerName}</td>
            <td>${review.text}</td>
            <td><span class="badge ${review.sentimentScore || 'pending'}">${review.sentimentScore || 'Pending AI'}</span></td>
            <td>
                <button onclick="editReview(${review.id}, '${review.customerName.replace(/'/g, "\\'")}', '${review.text.replace(/'/g, "\\'")}')" class="edit-btn">Edit</button>
                <button onclick="deleteReview(${review.id})" class="delete-btn">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Handle Form Submission/Creation
document.getElementById('reviewForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const customerName = document.getElementById('customerName').value;
    const text = document.getElementById('reviewText').value;

    await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerName, text })
    });

    document.getElementById('reviewForm').reset();
    fetchReviews(); 
});

// Handle Delete
async function deleteReview(id) {
    if(confirm('Are you sure you want to securely delete this record?')) {
        await fetch(`/api/reviews/${id}`, { method: 'DELETE' });
        fetchReviews(); 
    }
}

// Search Functionality
function searchTable() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filteredData = allReviews.filter(review => 
        review.customerName.toLowerCase().includes(query) || 
        review.text.toLowerCase().includes(query) ||
        (review.sentimentScore && review.sentimentScore.toLowerCase().includes(query))
    );
    renderTable(filteredData);
}

//Generate Report (Multiple columns, rows, timestamp, title)
function generateReport() {
    let csvContent = "data:text/csv;charset=utf-8,";
    
    csvContent += `AI Sentiment Analysis Report\nGenerated on: ${new Date().toLocaleString()}\n\n`;
    
    csvContent += "ID,Date,Customer Name,Review Text,Sentiment Score\n";
    
    allReviews.forEach(review => {
        const dateStr = new Date(review.date || review.review_date).toLocaleString();
        const safeText = `"${review.text.replace(/"/g, '""')}"`; 
        csvContent += `${review.id},${dateStr},${review.customerName},${safeText},${review.sentimentScore || 'Pending'}\n`;
    });

    // Trigger Download
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Sentiment_Report_${new Date().getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

async function editReview(id, oldName, oldText) {
    const newName = prompt("Edit Customer Name:", oldName);
    if (newName === null) return; // Stop if they hit Cancel
    
    const newText = prompt("Edit Review Text:", oldText);
    if (newText === null) return; // Stop if they hit Cancel

    // Make sure they didn't leave it completely blank
    if (newName.trim() === "" || newText.trim() === "") {
        alert("Error: Customer Name and Review Text cannot be empty.");
        return;
    }

    // Only send the update if they actually typed something new
    if (newName !== oldName || newText !== oldText) {
        try {
            const response = await fetch(`/api/reviews/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ customerName: newName, text: newText })
            });
            
            // If the backend fails, this forces an alert box to show us the exact error
            if (!response.ok) {
                const errorData = await response.json();
                alert("Server Error: " + (errorData.error || response.statusText));
                return;
            }
            
            alert("Success: Review updated and AI re-calculated!");
            fetchReviews(); // Refresh table to show new data
        } catch (error) {
            alert("Network Error: Could not connect to the server.");
        }
    } else {
        alert("Notice: No changes were made to the text.");
    }
}

// Load data when page opens
window.onload = fetchReviews;