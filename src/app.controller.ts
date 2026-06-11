import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('customer') // CONTROLL API
export class AppController {
  constructor(private readonly appService: AppService) {}
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('getallusers')
  getAllUsers(): string {
    return this.appService.getAllUsers();
  }
}
