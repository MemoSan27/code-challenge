import {
	Controller,
	Get,
	Post,
	Body,
	Patch,
	Param,
	Delete,
	Query,
} from "@nestjs/common";
import { CarService } from "./car.service";
import { CreateCarDto } from "./dto/create-car.dto";
import { UpdateCarDto } from "./dto/update-car.dto";
import { filter } from "./filter/car.filter";

@Controller("car")
export class CarController {
	constructor(private readonly carService: CarService) {}

	@Post()
	create(@Body() body: CreateCarDto) {
		return this.carService.create(body);
	}

	@Get()
	findAll(@Query() query: filter) {
		return this.carService.findAll(query);
	}

	@Get(":id")
	findOne(@Param("id") id: string) {
		return this.carService.findOne(id);
	}

	@Patch(":id")
	update(@Param("id") id: string, @Body() body: UpdateCarDto) {
		return this.carService.update(id, body);
	}

	@Delete(":id")
	remove(@Param("id") id: string) {
		return this.carService.remove(id);
	}
}
