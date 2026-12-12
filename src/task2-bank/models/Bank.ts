import { BankAccount } from "./BankAccount";

export class Bank {
  private accounts: BankAccount[] = [];

  openAccount(account: BankAccount): void {
    this.accounts.push(account);
  }

  transfer(fromNo: string, toNo: string, amount: number, pin: string): void {
    const fromAccount = this.findAccount(fromNo);
    const toAccount = this.findAccount(toNo);

    fromAccount.withdraw(amount, pin);
    toAccount.deposit(amount);
  }

  getTotalDeposits(): number {
    return this.accounts.reduce(
      (total, account) => total + account.getBalance(),
      0
    );
  }

  private findAccount(accountNumber: string): BankAccount {
    const account = this.accounts.find(
      (acc) => acc.accountNumber === accountNumber
    );
    if (!account) {
      throw new Error(`Account ${accountNumber} not found.`);
    }
    return account;
  }
}
