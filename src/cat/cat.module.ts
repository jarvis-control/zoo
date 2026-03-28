import { Module } from '@nestjs/common';
import { CatController } from './cat.controller';
import { CatService } from './cat.service';

// Decorator (enriches a class with features)
@Module({
  controllers: [CatController], // controller
  providers: [CatService], // service
})
export class CatModule {}
