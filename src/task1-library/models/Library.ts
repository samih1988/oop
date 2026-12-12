import { Book } from "./Book";
import { Member } from "./Member";

export class Library {
  private books: Book[] = [];
  private members: Member[] = [];

  addBook(book: Book): void {
    this.books.push(book);
  }

  addMember(member: Member): void {
    this.members.push(member);
  }

  borrowBook(memberId: number, bookId: number): void {
    const member = this.findMember(memberId);
    const book = this.findBook(bookId);
    member.borrowBook(book);
    console.log(`${member.name} borrowed "${book.title}"`);
  }

  returnBook(memberId: number, bookId: number): void {
    const member = this.findMember(memberId);
    const book = member.returnBook(bookId);
    console.log(`${member.name} returned "${book.title}"`);
  }

  listAvailable(): Book[] {
    return this.books.filter((book) => book.isAvailable);
  }

  private findMember(memberId: number): Member {
    const member = this.members.find((m) => m.memberId === memberId);
    if (!member) {
      throw new Error(`Member with ID ${memberId} not found.`);
    }
    return member;
  }

  private findBook(bookId: number): Book {
    const book = this.books.find((b) => b.id === bookId);
    if (!book) {
      throw new Error(`Book with ID ${bookId} not found.`);
    }
    return book;
  }
}
