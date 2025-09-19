import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TaskEntity } from './entities/task.entity';
import { NotFoundException } from '@nestjs/common';

const createMockRepo = () => ({
  create: jest.fn(),
  save: jest.fn(),
  findOne: jest.fn(),
  findAndCount: jest.fn(),
  delete: jest.fn(),
  createQueryBuilder: jest.fn(),
});

describe('TasksService', () => {
  let service: TasksService;
  let repo: any;
  const mockUser = { id: 1, email: 'a@b.com', role: 'USER' } as any;

  beforeEach(async () => {
    repo = createMockRepo();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: getRepositoryToken(TaskEntity), useValue: repo },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  it('create: should create and save a task', async () => {
    const dto = { title: 'T1', description: 'desc' };
    const created = { id: 1, ...dto, user: mockUser };
    repo.create.mockReturnValue(created);
    repo.save.mockResolvedValue(created);

    const res = await service.create(dto as any, mockUser);
    expect(repo.create).toHaveBeenCalled();
    expect(repo.save).toHaveBeenCalledWith(created);
    expect(res).toEqual(created);
  });

  it('findOne: should throw NotFoundException if not found or wrong user', async () => {
    repo.findOne.mockResolvedValue(null);
    await expect(service.findOne(1, mockUser)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('remove: should throw NotFoundException when delete affected=0', async () => {
    repo.delete.mockResolvedValue({ affected: 0 });
    await expect(service.remove(123, mockUser)).rejects.toBeInstanceOf(NotFoundException);
  });
});
