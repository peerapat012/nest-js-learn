import { Injectable, NotFoundException } from '@nestjs/common';
import { Task, TaskDocument } from './schema/task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const result = new this.taskModel(createTaskDto);
    return result.save();
  }

  async findAll(): Promise<Task[]> {
    return await this.taskModel.find().exec();
  }

  async findOne(id: string): Promise<Task> {
    const result = await this.taskModel.findById(id).exec();

    if (!result) {
      throw new Error(`Task with id ${id} not found`);
    }

    return result;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto): Promise<Task> {
    const result = await this.taskModel
      .findByIdAndUpdate(id, updateTaskDto, { new: true })
      .exec();

    if (!result) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }

    return result;
  }

  async delete(id: string) {
    try {
      const result = await this.taskModel.findByIdAndDelete(id).exec();

      if (!result) {
        throw new NotFoundException(`Task with id not found`);
      }

      return { message: 'Task deleted successfully' };
    } catch (err) {
      throw err;
    }
  }
}
