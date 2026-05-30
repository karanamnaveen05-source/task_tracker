// src/application/CreateTaskUseCase.js
class CreateTaskUseCase {
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
  }
  async execute(taskData) {
    // enforce rules like required title, valid due_date
    return await this.taskRepository.create(taskData);
  }
}
module.exports = CreateTaskUseCase;
