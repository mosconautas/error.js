import { ArgumentException } from "./argument-exception";

export class ArgumentParamException extends ArgumentException {
    public readonly params: any;
    public readonly errors: Error[];

    constructor(params: any, errors: Error[], message: string = "One or more parameters are not valid") {
        super(message);

        this.params = params;
        this.errors = errors;
    }

    public toJSON(): Record<string, any> {
        return Object.assign(super.toJSON(), {
            params: this.params,
            errors: this.errors,
        });
    }
}
