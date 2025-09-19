import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { TaskEntity } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { UserEntity } from '../users/entities/user.entity';
import { TaskStatus } from './entities/task-status.enum';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly tasksRepository: Repository<TaskEntity>,
  ) {}

  async create(createTaskDto: CreateTaskDto, user: UserEntity): Promise<TaskEntity> {
    const task = this.tasksRepository.create({
      ...createTaskDto,
      status: TaskStatus.PENDING,
      user,
    });
    return this.tasksRepository.save(task);
  }

  async findAll(user: UserEntity, page = 1, limit = 10, status?: TaskStatus) {
    const skip = (page - 1) * limit;
    const qb = this.tasksRepository.createQueryBuilder('task')
      .where('task.userId = :userId', { userId: user.id });

    if (status) {
      qb.andWhere('task.status = :status', { status });
    }

    const [items, total] = await qb
      .orderBy('task.createdAt', 'DESC')
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return {
      items,
      meta: {
        totalItems: total,
        itemCount: items.length,
        itemsPerPage: limit,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
      },
    };
  }

  async findAllForAdmin(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [items, total] = await this.tasksRepository.findAndCount({
      relations: ['user'],
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    });
    return {
      items,
      meta: {
        totalItems: total,
        itemCount: items.length,
        itemsPerPage: limit,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
      },
    };
  }

  async findOne(id: number, user: UserEntity): Promise<TaskEntity> {
    const task = await this.tasksRepository.findOne({
      where: { id, user: { id: user.id } },
    });
    if (!task) {
      throw new NotFoundException('Task not found or does not belong to this user');
    }
    return task;
  }

  async update(id: number, updateDto: UpdateTaskDto, user: UserEntity): Promise<TaskEntity> {
    const task = await this.tasksRepository.findOne({ where: { id, user: { id: user.id } }});
    if (!task) throw new NotFoundException('Task not found or does not belong to this user');

    Object.assign(task, updateDto);
    return this.tasksRepository.save(task);
  }

  async remove(id: number, user: UserEntity): Promise<void> {
    const res = await this.tasksRepository.delete({ id, user: { id: user.id } as any });
    if ((res as any).affected === 0) {
      throw new NotFoundException('Task not found or does not belong to this user');
    }
  }
}
