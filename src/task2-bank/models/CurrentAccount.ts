import { InsufficientFundsError } from "../errors/InsufficientFundsError";
import { InvalidAmountError } from "../errors/InvalidAmountError";
import { BankAccount } from "./BankAccount";

export class CurrentAccount extends BankAccount {
  constructor(
    owner: string,
    initialBalance: number,
    pin: string,
    public readonly overdraftLimit: number = 5000
  ) {
    super(owner, initialBalance, pin);
  }

  override withdraw(amount: number, pin: string): void {
    if (amount <= 0) {
      throw new InvalidAmountError(amount);
    }
    if (!this.verifyPin(pin)) {
      throw new Error("Invalid PIN.");
    }
    const available = this.balance + this.overdraftLimit;
    if (amount > available) {
      throw new InsufficientFundsError(amount, available);
    }
    this.balance -= amount;
    this.log(`Withdrew ${amount.toLocaleString("en-US")} EGP`);
  }
}
