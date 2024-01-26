import { DomainError } from "./domain-error";

export class InvalidParamError extends DomainError {
	constructor(
		public readonly params: any,
		public readonly error: Record<string, any>,
	) {
		super(`Invalid params: ${JSON.stringify(error)}`);
	}

	public toJSON(): Record<string, any> {
		return {
			name: this.name,
			message: this.message,
			params: this.params,
			error: this.error,
		};
	}
}
