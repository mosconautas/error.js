import { Exception } from "./exception";

export class DomainException extends Exception {}

/** @deprecated Utilizar a classe `DomainException` */
export class DomainError extends DomainException {}
