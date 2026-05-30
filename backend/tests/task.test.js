// tests/task.test.js
const request = require('supertest');
const app = require('../src/app');

describe("Task API", () => {
  it("should create a task", async () => {
    const res = await request(app).post('/tasks').send({ title: "Test Task" });
    expect(res.statusCode).toEqual(200);
    expect(res.body.title).toEqual("Test Task");
  });
});
