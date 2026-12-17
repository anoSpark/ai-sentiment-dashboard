const { Review, ProcessedReview } = require('../models/Review');

describe('OOP Model Unit Tests', () => {

    test('Review class should properly encapsulate data and return a summary', () => {
        const testReview = new Review(1, 'Pablo Johnson', 'This is a test review for the system.','2026-03-18');

        expect(testReview.customerName).toBe('Pablo Johnson');
        expect(testReview.id).toBe(1);

        const summary = testReview.getSummary();
        expect(summary).toContain('Review #1');
        expect(summary).toContain('Pablo Johnson');
    });

    test('ProcessedReview class should inherit properties and demonstrate polymorphism', () => {

        const aiReview = new ProcessedReview(2, 'Johnny Dude', 'Terrible product.', '2026-03-18', 'Negative', 'Customer is unhappy.');

        expect(aiReview.customerName).toBe('Johnny Dude');
        expect(aiReview.sentimentScore).toBe('Negative');

        const summary = aiReview.getSummary();
        expect(summary).toContain('[NEGATIVE]');
        expect(summary).toContain('AI Note: Customer is unhappy.');
    });
});
