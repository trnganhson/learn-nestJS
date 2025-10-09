import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
//like Express ? Yes
/**
 How to genereate a module:
 nest g module "module name"
 We have 2 entities: USer and Note, 1 user can write many Notes
 -controller is where to receive request from client
 - controller will call services to do implementations
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
