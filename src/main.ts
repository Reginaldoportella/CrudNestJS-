import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configuração do Swagger
  const config = new DocumentBuilder()
    .setTitle('CRUD NestJS API')
    .setDescription('API de exemplo com CRUD de Users, Products, Categories e Orders')
    .setVersion('1.0')
    .addTag('users', 'Operações de usuários')
    .addTag('products', 'Operações de produtos')
    .addTag('categories', 'Operações de categorias')
    .addTag('orders', 'Operações de pedidos')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
