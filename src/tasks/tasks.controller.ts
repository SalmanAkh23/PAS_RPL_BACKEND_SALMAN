import { Controller, Get, Post, Delete, Param, Body, UseGuards, Req, ForbiddenException } from '@nestjs/common'
import { TasksService } from './tasks.service'
import { AuthGuard } from '@nestjs/passport'

@Controller('api/tasks')
export class TasksController{
  constructor(private svc: TasksService){}

  @UseGuards(AuthGuard('jwt'))
  @Get()
  async list(@Req() req:any){
    const user = req.user
    return this.svc.findByUser(user.id)
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  async create(@Req() req:any, @Body() body:any){
    const user = req.user
    const title = body.title
    return this.svc.createForUser(user.id, title)
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  async del(@Req() req:any, @Param('id') id:number){
    const user = req.user
    const ok = await this.svc.deleteForUser(user.id, Number(id))
    if(!ok) throw new ForbiddenException()
    return { success: true }
  }
}
