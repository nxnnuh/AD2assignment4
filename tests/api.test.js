const request = require('supertest');
const app = require('../server');

describe('Bookstore API Tests', () => {

    // GET all books
    test('GET /api/books returns all books', async () => {
        const res = await request(app).get('/api/books');

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    // GET specific book
    test('GET /api/books/1 returns book with id 1', async () => {
        const res = await request(app).get('/api/books/1');

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('id', 1);
        expect(res.body).toHaveProperty('title');
    });

    // GET book that does not exist
    test('GET /api/books/999 returns 404', async () => {
        const res = await request(app).get('/api/books/999');

        expect(res.statusCode).toBe(404);
        expect(res.body).toHaveProperty('error');
    });

    // POST new book
    test('POST /api/books adds a new book', async () => {
        const newBook = {
            title: "Test Book",
            author: "Test Author",
            genre: "Test Genre",
            copiesAvailable: 4
        };

        const res = await request(app)
            .post('/api/books')
            .send(newBook);

        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('title', "Test Book");
        expect(res.body).toHaveProperty('author', "Test Author");
    });

    // PUT update book
    test('PUT /api/books/1 updates book 1', async () => {
        const updatedBook = {
            title: "Updated Title",
            author: "Updated Author",
            genre: "Updated Genre",
            copiesAvailable: 10
        };

        const res = await request(app)
            .put('/api/books/1')
            .send(updatedBook);

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('title', "Updated Title");
        expect(res.body).toHaveProperty('copiesAvailable', 10);
    });

    // DELETE book
    test('DELETE /api/books/2 deletes book 2', async () => {
        const res = await request(app)
            .delete('/api/books/2');

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('message');
    });

    // DELETE book that does not exist
    test('DELETE /api/books/999 returns 404', async () => {
        const res = await request(app)
            .delete('/api/books/999');

        expect(res.statusCode).toBe(404);
        expect(res.body).toHaveProperty('error');
    });

});
