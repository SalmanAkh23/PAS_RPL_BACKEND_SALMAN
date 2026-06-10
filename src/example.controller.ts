import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('api')
export class ExampleController {
  @Get('ping')
  ping() {
    return { pong: true }
  }

  @Post('example')
  example(@Body() body: any) {
    return { received: body }
  }
}

