// B1: Tạo lớp Book
class Book{
    id: number // mã sách
    title: string // tên sách
    author: string // tên tác giả
    year: number // năm phát hành sách
    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
// B2: Tạo lớp thư viện Library
class Library<T extends { id: number, name: string }>{
    // Tạo mảng chứa các quyển sách trong thư viện
    books: T[] = [];
    // Định nghĩa các phương thức
    // 1. Thêm sách vào thư viện
    addBook(book: T): void{
        this.books.push(book);
    }
    // 2. Tìm sách theo id (nếu có trả về sách, không có trả về undefined)
    getBookById(id: number): T | undefined{
        return this.books.find(item => item.id === id)
    }
    // 3. Xóa sách khỏi thư viện theo id
    removeBookById(id: number): void {
        let index = this.books.findIndex(item => item.id == id);
        if (index == -1) {
            console.log("Không có sách trong thư viện");
        } else {
            let confirmDelete = confirm(`Bạn có muốn xóa sách: ${this.books[index].name} hay không`)
            if (confirmDelete) {
                this.books.splice(index, 1);
            }
        }
    }
    // 4. Cập nhật thông tin sách
    updateBook(id: number, new_book: T): void{
        
    }
}
// B3: Viết các hàm triển khai ứng dụng