"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class InMemoryBookRepository {
    constructor() {
        this.items = [];
    }
    create(item) {
        this.items.push(item);
    }
    findById(id) {
        return this.items.find(b => b.id === id);
    }
    update(id, data) {
        const index = this.items.findIndex(b => b.id === id);
        if (index === -1)
            return undefined;
        const old = this.items[index];
        const updated = { ...old, ...data };
        this.items[index] = updated;
        return updated;
    }
    delete(id) {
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
//# sourceMappingURL=task8.js.map