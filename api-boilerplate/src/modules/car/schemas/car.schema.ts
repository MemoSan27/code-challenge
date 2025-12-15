import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import { StatusEnum } from "../enum/status.enum";

export type CarDocument = HydratedDocument<Car>;

@Schema()
export class Car {
	@Prop({ required: true, type: String })
	brand: string;

	@Prop({ required: true, type: String })
	model: string;

	@Prop({ required: true, type: Number })
	price: number;

	@Prop({ required: true, type: String })
	status: string;

	@Prop({ required: true, type: String })
	city: string;

	@Prop({ required: true, type: Date })
	expirationDate: Date;
}

export const CarSchema = SchemaFactory.createForClass(Car);
