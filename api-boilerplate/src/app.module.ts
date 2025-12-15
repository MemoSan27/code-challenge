import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { environments } from "./global/config/environments.config";
import { HealthModule } from "./modules/health/health.module";
import { CarModule } from './modules/car/car.module';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			load: [environments],
		}),

		MongooseModule.forRootAsync({
			connectionName: "main",
			useFactory: async (configService: ConfigService) => ({
				uri: configService.get<string>("db.main"),
			}),
			inject: [ConfigService],
		}),

		HealthModule,

		CarModule,
	],
	controllers: [],
})
export class AppModule {}
