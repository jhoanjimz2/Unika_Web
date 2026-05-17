import { Injectable }                                 from '@angular/core';
import { HttpClient, HttpContext, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError }                     from 'rxjs';
import { map, catchError }                            from 'rxjs/operators';
import { environment }                                from '../../environments/environment';
import { API_TOKEN }                                  from '../core/interceptors/http.interceptor.service';

/**
 * 🎓 HTTP REQUEST EXAMPLES SERVICE
 *
 * This file contains examples of how to make HTTP requests in Angular.
 * Each method represents a different type of request (GET, POST, PUT, PATCH, DELETE).
 */

@Injectable({
  providedIn: 'root'
})
export class ExamplesHttpService {

  constructor(private http: HttpClient) { }

  // ========================================
  // 📖 EXAMPLE 1: GET - Fetch list of books
  // ========================================
  /**
   * GET is used to READ/FETCH information from the server.
   * It doesn't modify anything, just retrieves data.
   *
   * Use case: Get all available books in the library
   */
  getBooks(): Observable<any[]> {
    return this.http
      .get<any[]>(`${environment.apiKrathemis}/library/books`, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .pipe(
        map((response: any[]) => {
          console.log('✅ Books list retrieved:', response);
          return response;
        })
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('❌ Error fetching books:', error);
          return throwError(() => error);
        })
      );
  }

  // ========================================
  // 📖 EXAMPLE 2: GET - Fetch specific book details
  // ========================================
  /**
   * GET with ID in the URL to fetch a specific resource.
   *
   * Use case: View complete details of a book by its ID
   */
  getBookById(bookId: string): Observable<any> {
    return this.http
      .get<any>(`${environment.apiKrathemis}/library/books/${bookId}`, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .pipe(
        map((response: any) => {
          console.log('✅ Book details retrieved:', response);
          return response;
        })
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('❌ Error fetching book details:', error);
          return throwError(() => error);
        })
      );
  }

  // ========================================
  // 📖 EXAMPLE 3: GET - Fetch with query parameters (filters)
  // ========================================
  /**
   * GET with query parameters (filters and pagination).
   * Query params go after the ? in the URL
   *
   * Use case: Search books by genre with pagination
   * Example URL: /library/books?genre=fiction&limit=10&page=1
   */
  searchBooks(genre: string, limit: number, page: number): Observable<any[]> {
    const url = `${environment.apiKrathemis}/library/books?genre=${genre}&limit=${limit}&page=${page}`;

    return this.http
      .get<any[]>(url, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .pipe(
        map((response: any[]) => {
          console.log('✅ Books search results:', response);
          return response;
        })
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('❌ Error searching books:', error);
          return throwError(() => error);
        })
      );
  }

  // ========================================
  // 📖 EXAMPLE 4: POST - Create a new book
  // ========================================
  /**
   * POST is used to CREATE new resources on the server.
   * Sends data in the request body.
   *
   * Use case: Add a new book to the library
   */
  createBook(bookData: any): Observable<any> {
    return this.http
      .post<any>(`${environment.apiKrathemis}/library/books`, bookData, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .pipe(
        map((response: any) => {
          console.log('✅ Book created successfully:', response);
          return response;
        })
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('❌ Error creating book:', error);
          return throwError(() => error);
        })
      );
  }

  // ========================================
  // 📖 EXAMPLE 5: POST - User registration (without token)
  // ========================================
  /**
   * POST for registration - No token required since user isn't authenticated yet.
   *
   * Use case: Register a new user in the system
   */
  registerUser(userData: any): Observable<any> {
    return this.http
      .post<any>(`${environment.apiKrathemis}/auth/register`, userData, {})
      .pipe(
        map((response: any) => {
          console.log('✅ User registered successfully:', response);
          return response;
        })
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('❌ Error registering user:', error);
          return throwError(() => error);
        })
      );
  }

  // ========================================
  // 📖 EXAMPLE 6: PUT - Update entire book record
  // ========================================
  /**
   * PUT is used to UPDATE a COMPLETE resource.
   * You must send ALL fields of the resource, even those you're not changing.
   *
   * Use case: Update all information of a book
   */
  updateBook(bookId: string, bookData: any): Observable<any> {
    return this.http
      .put<any>(`${environment.apiKrathemis}/library/books/${bookId}`, bookData, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .pipe(
        map((response: any) => {
          console.log('✅ Book updated completely:', response);
          return response;
        })
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('❌ Error updating book:', error);
          return throwError(() => error);
        })
      );
  }

  // ========================================
  // 📖 EXAMPLE 7: PATCH - Partial update (mark as read)
  // ========================================
  /**
   * PATCH is used to UPDATE a resource PARTIALLY.
   * You only send the fields you want to modify.
   *
   * Use case: Mark a book as read/unread
   */
  markBookAsRead(bookId: string, isRead: boolean): Observable<any> {
    return this.http
      .patch<any>(
        `${environment.apiKrathemis}/library/books/${bookId}/read-status`,
        { isRead }, // Only send the field we want to change
        {
          context: new HttpContext().set(API_TOKEN, { krathemis: true }),
        }
      )
      .pipe(
        map((response: any) => {
          console.log('✅ Book read status updated:', response);
          return response;
        })
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('❌ Error updating read status:', error);
          return throwError(() => error);
        })
      );
  }

  // ========================================
  // 📖 EXAMPLE 8: PATCH - Update book rating
  // ========================================
  /**
   * Another PATCH example - updating only the rating field.
   *
   * Use case: Rate a book (1-5 stars)
   */
  rateBook(bookId: string, rating: number): Observable<any> {
    return this.http
      .patch<any>(
        `${environment.apiKrathemis}/library/books/${bookId}/rating`,
        { rating },
        {
          context: new HttpContext().set(API_TOKEN, { krathemis: true }),
        }
      )
      .pipe(
        map((response: any) => {
          console.log('✅ Book rating updated:', response);
          return response;
        })
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('❌ Error updating rating:', error);
          return throwError(() => error);
        })
      );
  }

  // ========================================
  // 📖 EXAMPLE 9: DELETE - Remove a book
  // ========================================
  /**
   * DELETE is used to REMOVE a resource from the server.
   *
   * Use case: Delete a book from the library
   */
  deleteBook(bookId: string): Observable<any> {
    return this.http
      .delete<any>(`${environment.apiKrathemis}/library/books/${bookId}`, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .pipe(
        map((response: any) => {
          console.log('✅ Book deleted successfully:', response);
          return response;
        })
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('❌ Error deleting book:', error);
          return throwError(() => error);
        })
      );
  }

  // ========================================
  // 📖 EXAMPLE 10: GET without returning Observable (direct subscription)
  // ========================================
  /**
   * Sometimes you don't need to return the Observable, but execute
   * the request directly and do something with the response.
   *
   * Use case: Load book categories and store them
   */
  loadBookGenres(): void {
    this.http
      .get<any[]>(`${environment.apiKrathemis}/library/genres`, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .subscribe({
        next: (response) => {
          console.log('✅ Book genres loaded:', response);
          // Here you could save in a BehaviorSubject or variable
        },
        error: (error: HttpErrorResponse) => {
          console.error('❌ Error loading genres:', error);
        }
      });
  }

  // ========================================
  // 📖 EXAMPLE 11: POST - Upload book cover image
  // ========================================
  /**
   * Uploading files using FormData.
   *
   * Use case: Upload a cover image for a book
   */
  uploadBookCover(bookId: string, imageFile: File): Observable<any> {
    const formData = new FormData();
    formData.append('cover', imageFile);
    formData.append('bookId', bookId);

    return this.http
      .post<any>(`${environment.apiKrathemis}/library/books/upload-cover`, formData, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
        // Don't set Content-Type, Angular handles it automatically for FormData
      })
      .pipe(
        map((response: any) => {
          console.log('✅ Book cover uploaded:', response);
          return response;
        })
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('❌ Error uploading cover:', error);
          return throwError(() => error);
        })
      );
  }

  // ========================================
  // 📖 EXAMPLE 12: GET - Download book as PDF
  // ========================================
  /**
   * Downloading files with specific response type.
   *
   * Use case: Download a book in PDF format
   */
  downloadBookPDF(bookId: string): Observable<Blob> {
    return this.http
      .get(`${environment.apiKrathemis}/library/books/${bookId}/download`, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
        responseType: 'blob' // Important for file downloads
      })
      .pipe(
        map((response: Blob) => {
          console.log('✅ PDF downloaded successfully');
          return response;
        })
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('❌ Error downloading PDF:', error);
          return throwError(() => error);
        })
      );
  }
}

/**
 * 📝 IMPORTANT NOTES:
 *
 * 1. HttpClient: Angular service for making HTTP requests
 * 2. Observable: Asynchronous data stream (from RxJS)
 * 3. pipe: Allows chaining RxJS operators
 * 4. map: Transforms the response
 * 5. catchError: Catches errors
 * 6. subscribe: Executes the Observable (in the component that uses it)
 *
 * HTTP METHOD DIFFERENCES:
 * - GET: Fetch/Read data
 * - POST: Create new resources
 * - PUT: Update complete resource
 * - PATCH: Update partially
 * - DELETE: Remove resources
 *
 * WHEN TO USE EACH:
 * - List books → GET
 * - Add new book → POST
 * - Change all book data → PUT
 * - Change only the rating → PATCH
 * - Remove book → DELETE
 *
 * HEADERS & AUTHENTICATION:
 * - context: new HttpContext().set(API_TOKEN, { krathemis: true })
 *   This is used to add authentication headers to the request
 * - For requests without authentication (like register), use empty object {}
 */
