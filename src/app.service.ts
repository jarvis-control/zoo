import { Injectable } from '@nestjs/common';

// STEP4:
@Injectable() // Decorator (enriches a class with features)
export class AppService {
  public getHello(): string {
    return 'Hello World!';
  }

  public getDetail(): string {
    return 'Here are Zoo details!';
  }
}
