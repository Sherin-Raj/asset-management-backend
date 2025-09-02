import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';


@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  // create(data: Partial<User>) {
  //   const u = this.repo.create({ ...data, roles: ['Admin'] });
  //   return this.repo.save(u);
  // }

create(data: Partial<User>) {
  console.log("data",data)

  const u = this.repo.create({
    username: data.username,
    email: data.email,
    password: data.password,
    roles:  data.roles,
  });

  
  return this.repo.save(u);
}

  findByUsername(username: string) {
    return this.repo.findOne({ where: { username } });
  }

  findAll() { return this.repo.find(); }
}
