import { Injectable } from "@nestjs/common";
import { CreateCarDto } from "./dto/create-car.dto";
import { UpdateCarDto } from "./dto/update-car.dto";
import { InjectModel } from "@nestjs/mongoose";
import { Car } from "./schemas/car.schema";
import { Model } from "mongoose";
import { filter } from "./filter/car.filter";

@Injectable()
export class CarService {
	constructor(@InjectModel(Car.name, "main") private carModel: Model<Car>) {}

	async create(body: CreateCarDto) {
		const newCar = await this.carModel.create(body);

		return newCar;
	}

	async findAll(query: filter) {
		const { city } = query;

		const filters = {};

		if (city) {
			filters["city"] = city;
		}

		const cars = await this.carModel.find(filters);

		return cars;
	}

	findOne(id: string) {
		return `This action returns a #${id} car`;
	}

	update(id: string, body: UpdateCarDto) {
		return `This action updates a #${id} car`;
	}

	remove(id: string) {
		return `This action removes a #${id} car`;
	}
}
