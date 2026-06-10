import { Controller, Post, Body, BadRequestException } from '@nestjs/common'
import { AuthService } from './auth.service'

@Controller('api/auth')
export class AuthController{
  constructor(private auth: AuthService){}

  @Post('register')
  async register(@Body() body: any){
    // accept either { name, email, password } or { username, password }
    const name = body.name || body.username
    const email = body.email || body.username
    const password = body.password
    if(!email || !password || !name) throw new BadRequestException('Missing')
    const u = await this.auth.register(name,email,password)
    // return same shape as login (token + user) to allow auto-login after register
    return this.auth.login(u)
  }

  @Post('login')
  async login(@Body() body: any){
    const { email, password } = body
    const u = await this.auth.validate(email,password)
    if(!u) throw new BadRequestException('Invalid credentials')
    return this.auth.login(u)
  }
}
