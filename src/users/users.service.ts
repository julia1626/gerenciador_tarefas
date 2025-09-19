import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private usersRepository: Repository<UserEntity>,
  ) {}

  async findByUsername(username: string) {
    return this.usersRepository.findOneBy({ username });
  }

  async findById(id: string) {
    return this.usersRepository.findOneBy({ id });
  }

  async create(user: Partial<UserEntity>) {
    const u = this.usersRepository.create(user as any);
    return this.usersRepository.save(u);
  }

  async findAll() {
    return this.usersRepository.find();
  }

  async remove(id: string) {
    return this.usersRepository.delete(id);
  }
}