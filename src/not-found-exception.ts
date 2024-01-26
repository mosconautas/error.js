import { DomainException } from "./domain-exception";

export class NotFoundException extends DomainException {
    constructor(message?: string) {
        super(message ?? "No resource was found at the specified URI.");
    }
}
