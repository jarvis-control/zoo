import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

// STEP3:
@Controller() // Decorator (enriches a class with features)
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  public getHello(): string {
    return this.appService.getHello();
  }

  @Get('detail') // Core (o'zak)
  public getDetail(): string {
    return this.appService.getDetail();
  }
}
