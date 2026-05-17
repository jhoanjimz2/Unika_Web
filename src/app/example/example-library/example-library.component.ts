import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil }           from 'rxjs';
import { ExamplesHttpService }          from '../examples.service';

/**
 * 🎓 EXAMPLE COMPONENT - HOW TO USE HTTP SERVICES
 *
 * This component demonstrates how to call HTTP methods from a service
 * and handle the responses in your component.
 */

@Component({
  selector: 'app-example-library',
  template: ``
})
export class ExampleLibraryComponent implements OnInit, OnDestroy {

  // ========================================
  // PROPERTIES / STATE
  // ========================================
  books: any[] = [];
  selectedBook: any = null;

  // For unsubscribing when component is destroyed
  private destroy$ = new Subject<void>();

  constructor(
    private examplesService: ExamplesHttpService
  ) { }

  ngOnInit(): void {
    // Load books when component initializes
    this.loadBooks();

    // Load genres directly (example 10)
    this.examplesService.loadBookGenres();
  }

  ngOnDestroy(): void {
    // Clean up subscriptions to prevent memory leaks
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ========================================
  // 📖 EXAMPLE 1: GET - Fetch all books
  // ========================================
  /**
   * Shows how to call a GET method that returns a list.
   * We subscribe to the Observable and handle success/error cases.
   */
  loadBooks(): void {

    this.examplesService.getBooks()
      .pipe(takeUntil(this.destroy$)) // Automatically unsubscribe when component is destroyed
      .subscribe({
        next: (books) => {
          // SUCCESS: We received the data
          console.log('Books loaded successfully:', books);
          this.books = books;
        },
        error: (error) => {
          // ERROR: Something went wrong
          console.error('Error loading books:', error);
        },
        complete: () => {
          // COMPLETE: The Observable finished (optional)
          console.log('Books loading completed');
        }
      });
  }

  // ========================================
  // 📖 EXAMPLE 2: GET - Fetch specific book by ID
  // ========================================
  /**
   * Shows how to call a GET method with parameters.
   * Useful when user clicks on a book to see details.
   */
  viewBookDetails(bookId: string): void {

    this.examplesService.getBookById(bookId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (book) => {
          console.log('Book details loaded:', book);
          this.selectedBook = book;
        },
        error: (error) => {
          console.error('Error loading book details:', error);
        }
      });
  }

  // ========================================
  // 📖 EXAMPLE 3: GET - Search with filters
  // ========================================
  /**
   * Shows how to pass multiple parameters to a GET method.
   * Useful for search forms with filters.
   */
  searchBooksByGenre(genre: string): void {
    const limit = 10;
    const page = 1;


    this.examplesService.searchBooks(genre, limit, page)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (books) => {
          console.log('Search results:', books);
          this.books = books;
        },
        error: (error) => {
          console.error('Error searching books:', error);
        }
      });
  }

  // ========================================
  // 📖 EXAMPLE 4: POST - Create new book
  // ========================================
  /**
   * Shows how to send data to create a new resource.
   * Usually called from a form submission.
   */
  createNewBook(): void {
    // Data that would typically come from a form
    const newBookData = {
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      genre: 'Fiction',
      year: 1925,
      isbn: '978-0-7432-7356-5'
    };


    this.examplesService.createBook(newBookData)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (createdBook) => {
          console.log('Book created successfully:', createdBook);
          // Add the new book to the list
          this.books.push(createdBook);
          alert('Book created successfully!');
        },
        error: (error) => {
          console.error('Error creating book:', error);
        }
      });
  }

  // ========================================
  // 📖 EXAMPLE 5: POST - Register user (no token)
  // ========================================
  /**
   * Shows how to register a new user.
   * This doesn't require authentication.
   */
  registerNewUser(): void {
    const userData = {
      email: 'john.doe@example.com',
      password: 'SecurePass123',
      name: 'John Doe'
    };


    this.examplesService.registerUser(userData)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          console.log('User registered successfully:', response);
          alert('Registration successful! Please login.');
        },
        error: (error) => {
          console.error('Error registering user:', error);
        }
      });
  }

  // ========================================
  // 📖 EXAMPLE 6: PUT - Update entire book
  // ========================================
  /**
   * Shows how to update a complete resource.
   * You must send ALL fields, even if you're only changing one.
   */
  updateCompleteBook(bookId: string): void {
    // All fields must be included
    const updatedBookData = {
      title: 'The Great Gatsby - Special Edition',
      author: 'F. Scott Fitzgerald',
      genre: 'Classic Fiction',
      year: 1925,
      isbn: '978-0-7432-7356-5',
      pages: 180,
      publisher: 'Scribner'
    };


    this.examplesService.updateBook(bookId, updatedBookData)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (updatedBook) => {
          console.log('Book updated successfully:', updatedBook);
          // Update the book in the list
          const index = this.books.findIndex(b => b.id === bookId);
          if (index !== -1) {
            this.books[index] = updatedBook;
          }
          alert('Book updated successfully!');
        },
        error: (error) => {
          console.error('Error updating book:', error);
        }
      });
  }

  // ========================================
  // 📖 EXAMPLE 7: PATCH - Mark book as read
  // ========================================
  /**
   * Shows how to partially update a resource.
   * Only send the field you want to change.
   */
  toggleReadStatus(bookId: string, currentStatus: boolean): void {
    const newStatus = !currentStatus;

    this.examplesService.markBookAsRead(bookId, newStatus)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          console.log('Read status updated:', response);
          // Update the book status in the list
          const book = this.books.find(b => b.id === bookId);
          if (book) {
            book.isRead = newStatus;
          }
          alert(`Book marked as ${newStatus ? 'read' : 'unread'}!`);
        },
        error: (error) => {
          console.error('Error updating read status:', error);
        }
      });
  }

  // ========================================
  // 📖 EXAMPLE 8: PATCH - Rate a book
  // ========================================
  /**
   * Another PATCH example - updating just the rating.
   */
  rateBook(bookId: string, rating: number): void {
    // Validate rating
    if (rating < 1 || rating > 5) {
      alert('Rating must be between 1 and 5');
      return;
    }

    this.examplesService.rateBook(bookId, rating)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          console.log('Book rated successfully:', response);
          // Update the rating in the list
          const book = this.books.find(b => b.id === bookId);
          if (book) {
            book.rating = rating;
          }
          alert(`Book rated with ${rating} stars!`);
        },
        error: (error) => {
          console.error('Error rating book:', error);
        }
      });
  }

  // ========================================
  // 📖 EXAMPLE 9: DELETE - Remove a book
  // ========================================
  /**
   * Shows how to delete a resource.
   * Usually called after user confirmation.
   */
  deleteBook(bookId: string): void {
    // It's good practice to ask for confirmation
    const confirmDelete = confirm('Are you sure you want to delete this book?');

    if (!confirmDelete) {
      return;
    }


    this.examplesService.deleteBook(bookId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          console.log('Book deleted successfully:', response);
          // Remove the book from the list
          this.books = this.books.filter(book => book.id !== bookId);
          alert('Book deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting book:', error);
        }
      });
  }

  // ========================================
  // 📖 EXAMPLE 11: POST - Upload book cover
  // ========================================
  /**
   * Shows how to upload a file.
   * Usually called when user selects a file from input.
   */
  onFileSelected(event: Event, bookId: string): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      return;
    }

    const file = input.files[0];

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }


    this.examplesService.uploadBookCover(bookId, file)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          console.log('Cover uploaded successfully:', response);
          // Update the book cover URL in the list
          const book = this.books.find(b => b.id === bookId);
          if (book) {
            book.coverUrl = response.coverUrl;
          }
          alert('Cover uploaded successfully!');
        },
        error: (error) => {
          console.error('Error uploading cover:', error);
        }
      });
  }

  // ========================================
  // 📖 EXAMPLE 12: GET - Download PDF
  // ========================================
  /**
   * Shows how to download a file.
   * Creates a download link and triggers it automatically.
   */
  downloadBookPDF(bookId: string, bookTitle: string): void {

    this.examplesService.downloadBookPDF(bookId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (blob) => {
          console.log('PDF downloaded successfully');

          // Create a download link
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `${bookTitle}.pdf`;
          link.click();

          // Clean up
          window.URL.revokeObjectURL(url);

          alert('Download started!');
        },
        error: (error) => {
          console.error('Error downloading PDF:', error);
        }
      });
  }

  // ========================================
  // 📖 BONUS: Chaining multiple requests
  // ========================================
  /**
   * Sometimes you need to make multiple requests in sequence.
   * For example: create a book, then upload its cover.
   */
  createBookWithCover(bookData: any, coverFile: File): void {

    // First, create the book
    this.examplesService.createBook(bookData)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (createdBook) => {
          console.log('Book created:', createdBook);

          // Then, upload the cover for the newly created book
          this.examplesService.uploadBookCover(createdBook.id, coverFile)
            .pipe(takeUntil(this.destroy$))
            .subscribe({
              next: (coverResponse) => {
                console.log('Cover uploaded:', coverResponse);
                createdBook.coverUrl = coverResponse.coverUrl;
                this.books.push(createdBook);
                alert('Book created with cover successfully!');
              },
              error: (error) => {
                console.error('Error uploading cover:', error);
                // Book was created but cover failed
                this.books.push(createdBook);
              }
            });
        },
        error: (error) => {
          console.error('Error creating book:', error);
        }
      });
  }
}

/**
 * 📝 KEY CONCEPTS TO UNDERSTAND:
 *
 * 1. SUBSCRIBE:
 *    - Always subscribe to Observables to execute them
 *    - Use next, error, and complete callbacks
 *
 * 2. UNSUBSCRIBE:
 *    - Use takeUntil(this.destroy$) to prevent memory leaks
 *    - Always implement ngOnDestroy
 *
 * 3. LOADING STATES:
 *
 * 4. ERROR HANDLING:
 *    - Always handle errors in the subscribe error callback
 *    - Show user-friendly error messages
 *
 * 5. UI UPDATES:
 *    - Update component properties in the success callback
 *    - Angular will automatically update the view
 *
 * COMMON PATTERNS:
 * - Load data on init → ngOnInit()
 * - User action → call service method → update UI
 * - Form submission → collect data → POST/PUT → refresh list
 * - Delete → confirm → DELETE → remove from array
 */
