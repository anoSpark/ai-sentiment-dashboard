class Review {
    constructor(id, customerName, text, date) {
        this.id=id;
        this.customerName=customerName;
        this.text=text;
        this.date=date;
    }

    getSummary(){
        return `Review #${this.id} by ${this.customerName}: "${this.text.substring(0, 30)}..."`;
    }
}
//inherits all properties from the Review class
class ProcessedReview extends Review {
    constructor(id, customerName, text, date, sentimentScore, aiNotes){
        super(id, customerName, text, date);
        this.sentimentScore = sentimentScore;
        this.aiNotes = aiNotes;
    }
    //Overrides parent getSummary method
    getSummary(){
        return `[${this.sentimentScore.toUpperCase()}] Review #${this.id} by ${this.customerName}: "${this.text.substring(0, 30)}..." - AI Note: ${this.aiNotes}`;
    }
}

module.exports = { Review, ProcessedReview };