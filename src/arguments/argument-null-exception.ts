import { ArgumentException } from "./argument-exception";

export class ArgumentNullException extends ArgumentException {
    constructor(public readonly paramName: string, message?: string) {
        super(message ?? `Argument "${paramName}" cannot be a null value`);
    }

    public toJSON(): Record<string, any> {
        return Object.assign(super.toJSON(), {
            paramName: this.paramName,
        });
    }
}
