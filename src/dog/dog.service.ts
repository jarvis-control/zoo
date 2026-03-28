import { Injectable } from '@nestjs/common';

@Injectable() // Decorator (enriches a class with features)
export class DogService {
  public getHello(): string {
    return 'WOW-WOW';
  }

  public introduce(): string {
    return 'My name is REX';
  }

  public modifyDetail(): string {
    return 'Successfully modified';
  }
}
