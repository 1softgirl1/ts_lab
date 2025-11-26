interface Repository<T> {
    create(item: T): void;
    findById(id: string): T | undefined;
    update(id: string, data: Partial<T>): T | undefined;
    delete(id: string): boolean;
}

interface MemoryRepository<T extends { id: string }> extends Repository<T> {}

type Book = {
    id: string;
    title: string;
    author: string;
    year: number;
};

class InMemoryBookRepository implements MemoryRepository<Book> {
    private items: Book[] = [];

    create(item: Book): void {
        this.items.push(item);
    }

    findById(id: string): Book | undefined {
        return this.items.find(b => b.id === id);
    }

    update(id: string, data: Partial<Book>): Book | undefined {
        const index = this.items.findIndex(b => b.id === id);
        if (index === -1) return undefined;

        const old = this.items[index];
        const updated: Book = { ...old, ...data } as Book;
        this.items[index] = updated;
        return updated;
    }

    delete(id: string): boolean {
        const initialLength = this.items.length;
        this.items = this.items.filter(b => b.id !== id);
        return this.items.length < initialLength;
    }
}


const repo = new InMemoryBookRepository();


repo.create({ id: "1", title: "Book One", author: "Author A", year: 2001 });
repo.create({ id: "2", title: "Book Two", author: "Author B", year: 2002 });


console.log(repo.findById("1"));
console.log(repo.findById("3"));

const updated = repo.update("1", { title: "Updated Book One", year: 2021 });
console.log(updated);

console.log(repo.delete("2"));
console.log(repo.findById("2"));

console.log(repo);