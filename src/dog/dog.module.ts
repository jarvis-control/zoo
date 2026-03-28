import { Module } from '@nestjs/common';
import { DogController } from './dog.controller';
import { DogService } from './dog.service';

@Module({
  // Decorator (enriches a class with features)
  controllers: [DogController], // controller
  providers: [DogService], // service
})
export class DogModule {}
