import { InsufficientFundsError } from "../errors/InsufficientFundsError";
import { InvalidAmountError } from "../errors/InvalidAmountError";

export class BankAccount {
  private static nextNumber = 1001;

  public readonly accountNumber: string;
  protected balance: number;
  public owner: string;
  #pin: string;
  private transactions: string[] = [];

  constructor(owner: string, initialBalance: number, pin: string) {
    if (initialBalance < 0) {
      throw new InvalidAmountError(initialBalance);
    }
    this.accountNumber = `EG-${BankAccount.nextNumber++}`;
    this.owner = owner;
    this.balance = initialBalance;
    this.#pin = pin;
    this.log(`Account opened with ${initialBalance.toLocaleString("en-US")} EGP`);
  }

  get history(): readonly string[] {
    return this.transactions;
  }

  getBalance(): number {
    return this.balance;
  }

  verifyPin(pin: string): boolean {
    return this.#pin === pin;
  }

  deposit(amount: number): void {
    if (amount <= 0) {
      throw new InvalidAmountError(amount);
    }
    this.balance += amount;
    this.log(`Deposited ${amount.toLocaleString("en-US")} EGP`);
  }

  withdraw(amount: number, pin: string): void {
    if (amount <= 0) {
      throw new InvalidAmountError(amount);
    }
    if (!this.verifyPin(pin)) {
      throw new Error("Invalid PIN.");
    }
    if (amount > this.balance) {
      throw new InsufficientFundsError(amount, this.balance);
    }
    this.balance -= amount;
    this.log(`Withdrew ${amount.toLocaleString("en-US")} EGP`);
  }

  protected log(message: string): void {
    this.transactions.push(message);
  }
}
