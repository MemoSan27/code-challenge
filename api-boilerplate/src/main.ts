import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";
import { CorsOptions } from "@nestjs/common/interfaces/external/cors-options.interface";
import helmet from "helmet";
import { HttpExceptionFilter } from "./global/filters/http-exception.filter";
import { ResponseInterceptor } from "./global/interceptors/http-response.interceptor";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	const corsOptions: CorsOptions = {
		origin: "*",
		methods: "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
		preflightContinue: false,
		optionsSuccessStatus: 204,
		credentials: true,
	};

	app.enableCors(corsOptions);

	app.use(helmet());

	app.setGlobalPrefix("api");

	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			transform: true,
		}),
	);

	app.useGlobalInterceptors(new ResponseInterceptor());

	app.useGlobalFilters(new HttpExceptionFilter());

	await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
