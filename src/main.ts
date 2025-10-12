import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
//like Express ? Yes
/**
 How to genereate a module:
 nest g module "module name"
 We have 2 entities: USer and Note, 1 user can write many Notes
 -controller is where to receive request from client
 - controller will call services to do implementations
 Prisma = dependency which connect to DB using ORM(Object Relation Migrate)
 Now add a module named "prisma"
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //add middleware HERE !
  app.enableCors()
  app.useGlobalPipes(new ValidationPipe())
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
