import { Book } from "./Book";

export class Member {
  public static readonly MAX_BOOKS = 3;

  private borrowed: Book[] = [];

  constructor(
    public readonly memberId: number,
    public name: string
  ) {}

  get borrowedCount(): number {
    return this.borrowed.length;
  }

  borrowBook(book: Book): void {
    if (this.borrowed.length >= Member.MAX_BOOKS) {
      throw new Error(
        `${this.name} cannot borrow more than ${Member.MAX_BOOKS} books`
      );
    }
    book.markBorrowed();
    this.borrowed.push(book);
  }

  returnBook(bookId: number): Book {
    const index = this.borrowed.findIndex((b) => b.id === bookId);
    if (index === -1) {
      throw new Error(
        `${this.name} did not borrow a book with ID ${bookId}.`
      );
    }
    const [book] = this.borrowed.splice(index, 1);
    book.markReturned();
    return book;
  }
}
