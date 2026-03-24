import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Student_assign } from './assignment';
import { Repository } from 'typeorm';
@Injectable()
export class AppService {
  constructor(
    @InjectRepository(Student_assign)
    private readonly studentrepo: Repository<Student_assign>,
  ) {}
  async saveuser(dto: Student_assign) {
    return await this.studentrepo.save(dto);
  }
  async saveall() {
    return await this.studentrepo.find();
  }
  async getUserById(id: number) {
    return await this.studentrepo.findOneBy({ id });
  }
  async delete2(id: number) {
    return await this.studentrepo.delete(id);
  }
}
