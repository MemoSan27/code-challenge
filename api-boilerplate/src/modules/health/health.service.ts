import { Injectable } from "@nestjs/common";

@Injectable()
export class HealthService {
	getHealth() {
		return "API running successfully";
	}
}
