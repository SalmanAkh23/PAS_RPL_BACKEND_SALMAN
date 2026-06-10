import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm/repository/Repository'

import { User } from '../entities/user.entity'
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt'

@Injectable()
export class AuthService{
  constructor(
    @InjectRepository(User) private users: Repository<User>,
    private jwt: JwtService,
  ){}

  async register(name:string,email:string,password:string){
    const hashed = await bcrypt.hash(password,10)
    const u = this.users.create({ name, email, password: hashed })
    return this.users.save(u)
  }

  async validate(email:string,password:string){
    const u = await this.users.findOneBy({ email })
    if(!u) return null
    const ok = await bcrypt.compare(password,u.password)
    if(!ok) return null
    const { password:_, ...rest } = u as any
    return rest
  }

  async login(user:any){
    const payload = { sub: user.id, email: user.email, name: user.name }
    return { token: this.jwt.sign(payload), user: payload }
  }
}
