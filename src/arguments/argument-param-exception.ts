import { ArgumentException } from "./argument-exception";

export class ArgumentParamException extends ArgumentException {
    constructor(public readonly params: any, public readonly error: Record<string, any>) {
        super(JSON.stringify(error));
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
