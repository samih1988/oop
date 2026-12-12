export class InvalidAmountError extends Error {
  constructor(public readonly amount: number) {
    super(`Amount must be greater than 0 (received ${amount}).`);
    this.name = "InvalidAmountError";
  }
}
