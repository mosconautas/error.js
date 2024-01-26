export class DomainError extends Error {
    public readonly name: string;
    public readonly timestamp: Date;

    constructor(error: Error | DomainError);
    constructor(message: string);
    constructor(message: string, timestamp?: Date);
    constructor(name: string, message: string, timestamp?: Date);
    constructor() {
        super();

        if (arguments[0] instanceof Error) {
            this.name = arguments[0].name;
            this.stack = arguments[0].stack;
            this.message = arguments[0].message;
            this.timestamp = arguments[0] instanceof DomainError ? arguments[0].timestamp : new Date();
        } else if (arguments.length === 3) {
            this.name = arguments[0];
            this.message = arguments[1];
            this.timestamp = arguments[2] ?? new Date();
        } else if (typeof arguments[1] === "string") {
            this.name = arguments[0];
            this.message = arguments[1];
            this.timestamp = new Date();
        } else {
            this.name = "DomainError";
            this.message = arguments[0];
            this.timestamp = arguments[1] ?? new Date();
        }
    }


    public toString(): string {
        return `${this.name}: ${this.message}`;

    }

    public toJSON(): Record<string, any> {
        return {
            name: this.name,
            message: this.message,
            timestamp: this.timestamp,
        };
    }
}
