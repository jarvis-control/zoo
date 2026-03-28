import { Injectable } from '@nestjs/common';

@Injectable() // Decorator (enriches a class with features)
export class CatService {
  public getHello(): string {
    return 'MYEOW';
  }

  public introduce(): string {
    return 'My name is TOM';
  }
}
