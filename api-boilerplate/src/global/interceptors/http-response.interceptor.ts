import {
	CallHandler,
	ExecutionContext,
	Injectable,
	NestInterceptor,
} from "@nestjs/common";
import { Observable, map } from "rxjs";
import { Request, Response } from "express";

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
	intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
		const httpCtx = context.switchToHttp();

		const request = httpCtx.getRequest<Request>();
		const response = httpCtx.getResponse<Response>();

		const isProd = process.env.NODE_ENV === "prod";

		return next.handle().pipe(
			map((data) => {
				return {
					success: true,
					statusCode: response.statusCode,
					...(isProd ? {} : { path: request.url }),
					data,
					timestamp: new Date().toISOString(),
				};
			}),
		);
	}
}
