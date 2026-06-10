import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Task } from '../entities/task.entity'
import { User } from '../entities/user.entity'

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task) private tasks: Repository<Task>,
    @InjectRepository(User) private users: Repository<User>,
  ) {}

  async findByUser(userId: number) {
    return this.tasks.find({ where: { user: { id: userId } }, order: { id: 'ASC' } })
  }

  async createForUser(userId: number, title: string) {
    const user = await this.users.findOneBy({ id: userId })
    if (!user) throw new NotFoundException('User not found')
    const t = this.tasks.create({ title, user })
    return this.tasks.save(t)
  }

  async deleteForUser(userId: number, taskId: number) {
    const task = await this.tasks.findOne({ where: { id: taskId, user: { id: userId } } })
    if (!task) return false
    await this.tasks.remove(task)
    return true
  }
}

