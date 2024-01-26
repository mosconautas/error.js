import { DomainError } from "./domain-error";

export class NotFoundError extends DomainError {
	constructor(message?: string) {
		super(message ?? "No resource was found at the specified URI.");
	}
}
