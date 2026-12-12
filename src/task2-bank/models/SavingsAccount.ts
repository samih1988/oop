import { BankAccount } from "./BankAccount";

export class SavingsAccount extends BankAccount {
  private static readonly MAX_MONTHLY_WITHDRAWALS = 3;
  private monthlyWithdrawals = 0;

  constructor(
    owner: string,
    initialBalance: number,
    pin: string,
    private readonly interestRate: number
  ) {
    super(owner, initialBalance, pin);
  }

  addMonthlyInterest(): number {
    const interest = (this.balance * this.interestRate) / 12;
    this.balance += interest;
    this.log(`Monthly interest added: ${interest.toLocaleString("en-US")} EGP`);
    return interest;
  }

  override withdraw(amount: number, pin: string): void {
    if (this.monthlyWithdrawals >= SavingsAccount.MAX_MONTHLY_WITHDRAWALS) {
      throw new Error(
        `Monthly withdrawal limit (${SavingsAccount.MAX_MONTHLY_WITHDRAWALS}) reached for ${this.accountNumber}.`
      );
    }
    super.withdraw(amount, pin);
    this.monthlyWithdrawals++;
  }
}
