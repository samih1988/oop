import { Book } from "./models/Book";
import { Library } from "./models/Library";
import { Member } from "./models/Member";

const library = new Library();

// إنشاء 4 كتب
const book1 = new Book("Clean Code", "Robert Martin", 2008, "978-0132350884");
const book2 = new Book("The Pragmatic Programmer", "Andrew Hunt", 1999);
const book3 = new Book("Refactoring", "Martin Fowler", 2018);
const book4 = new Book("Design Patterns", "Erich Gamma", 1994);

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);

// إنشاء عضوين
const ahmed = new Member(1, "Ahmed");
const sara = new Member(2, "Sara");

library.addMember(ahmed);
library.addMember(sara);

// طباعة وصف الكتاب الأول
console.log(book1.describe());

// تنفيذ 3 عمليات استعارة على الأقل
library.borrowBook(ahmed.memberId, book1.id);
library.borrowBook(ahmed.memberId, book2.id);
library.borrowBook(ahmed.memberId, book3.id);

// محاولة استعارة كتاب رابع (يتجاوز الحد الأقصى Member.MAX_BOOKS = 3)
try {
  library.borrowBook(ahmed.memberId, book4.id);
} catch (error) {
  if (error instanceof Error) {
    console.error(`\x1b[31mError: ${error.message}\x1b[0m`);
  }
}

// تنفيذ عملية إرجاع واحدة
library.returnBook(ahmed.memberId, book2.id);

// ملخص النتائج
console.log(`Available books: ${library.listAvailable().length}`);
console.log(`Total books created: ${Book.getTotalBooks()}`);
