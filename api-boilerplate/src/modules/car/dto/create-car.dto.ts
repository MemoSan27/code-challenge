import {
	IsDate,
	IsEnum,
	IsNotEmpty,
	IsNumber,
	IsString,
} from "class-validator";
import { StatusEnum } from "../enum/status.enum";
import { Type } from "class-transformer";

export class CreateCarDto {
	@IsString()
	@IsNotEmpty()
	brand: string;

	@IsString()
	@IsNotEmpty()
	model: string;

	@IsNumber()
	@IsNotEmpty()
	price: number;

	@IsEnum(StatusEnum)
	@IsNotEmpty()
	status: StatusEnum;

	@IsString()
	@IsNotEmpty()
	city: string;

	@IsDate()
	@Type(() => Date)
	@IsNotEmpty()
	expirationDate: Date;
}
