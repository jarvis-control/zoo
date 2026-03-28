import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatModule } from './cat/cat.module';
import { DogModule } from './dog/dog.module';

// STEP2:
@Module({ // Decorator (enriches a class with features)
  imports: [CatModule, DogModule], // app.module.ts <=
  controllers: [AppController], // controller
  providers: [AppService], // service
})
export class AppModule {} // app.module.ts =>
