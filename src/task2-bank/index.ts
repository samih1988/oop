import { InsufficientFundsError } from "./errors/InsufficientFundsError";
import { InvalidAmountError } from "./errors/InvalidAmountError";
import { Bank } from "./models/Bank";
import { CurrentAccount } from "./models/CurrentAccount";
import { SavingsAccount } from "./models/SavingsAccount";

const bank = new Bank();

// 1. فتح حسابين (توفير وجاري)
const saraSavings = new SavingsAccount("Sara", 10000, "1234", 0.12);
const omarCurrent = new CurrentAccount("Omar", 2000, "5678", 5000);

bank.openAccount(saraSavings);
bank.openAccount(omarCurrent);

console.log(
  `Opened ${saraSavings.accountNumber} for ${saraSavings.owner} (Savings, ${saraSavings.getBalance().toLocaleString("en-US")} EGP)`
);
console.log(
  `Opened ${omarCurrent.accountNumber} for ${omarCurrent.owner} (Current, ${omarCurrent.getBalance().toLocaleString("en-US")} EGP, overdraft ${omarCurrent.overdraftLimit.toLocaleString("en-US")})`
);

function handleBankError(error: unknown): void {
  if (error instanceof InsufficientFundsError) {
    console.error(`\x1b[31mInsufficientFunds: ${error.message}\x1b[0m`);
  } else if (error instanceof InvalidAmountError) {
    console.error(`\x1b[31mInvalidAmount: ${error.message}\x1b[0m`);
  } else if (error instanceof Error) {
    console.error(`\x1b[31mError: ${error.message}\x1b[0m`);
  }
}

// 2. تحويل 1,500 جنيه من سارة إلى عمر
try {
  bank.transfer(saraSavings.accountNumber, omarCurrent.accountNumber, 1500, "1234");
  console.log(
    `Transfer 1,500 EGP ${saraSavings.accountNumber} -> ${omarCurrent.accountNumber}: done`
  );
} catch (error) {
  handleBankError(error);
}

// 3. سحب 6,000 جنيه من حساب عمر (باستخدام السحب على المكشوف)
try {
  omarCurrent.withdraw(6000, "5678");
  console.log(
    `Omar withdrew 6,000 EGP -> balance ${omarCurrent.getBalance().toLocaleString("en-US")} EGP`
  );
} catch (error) {
  handleBankError(error);
}

// 4. محاولة سحب 4,000 جنيه من عمر (يتجاوز الرصيد المتاح 2,500 -> يرمي InsufficientFundsError)
try {
  omarCurrent.withdraw(4000, "5678");
} catch (error) {
  handleBankError(error);
}

// 5. تجربة إيداع مبلغ سالب (يرمي InvalidAmountError)
try {
  saraSavings.deposit(-200);
} catch (error) {
  handleBankError(error);
}

// 6. إضافة الفائدة الشهرية لحساب سارة
const interest = saraSavings.addMonthlyInterest();
console.log(
  `${saraSavings.owner} monthly interest added: ${interest.toLocaleString("en-US")} EGP`
);
