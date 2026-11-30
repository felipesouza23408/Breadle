import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Book, BookService } from '../../services/book.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <main class="home-page">
      <section class="home-hero">
        <span class="home-eyebrow">LEITURA, NO SEU RITMO</span>
        <h1>Bem-vindo ao Breadle</h1>
        <p>Uma plataforma criada para incentivar a leitura e facilitar o acesso aos livros.</p>
        <a class="home-primary" routerLink="/books">Explorar livros</a>
      </section>

      <section class="home-books" aria-labelledby="featured-heading">
        <div class="home-section-heading">
          <h2 id="featured-heading">Uma leitura para começar</h2>
          <a routerLink="/books" class="all-books-link">Ver o acervo <span aria-hidden="true">→</span></a>
        </div>

        <p class="home-feedback" *ngIf="booksError" role="alert">
          {{ booksError }}
          <button type="button" (click)="loadFeaturedBooks()">Tentar novamente</button>
        </p>

        <a
          class="featured-book"
          *ngIf="!booksError && featuredBooks[0] as book"
          [routerLink]="['/books', book.id]"
        >
          <div class="book-cover">
            <img *ngIf="book.capaUrl" [src]="book.capaUrl" [alt]="'Capa de ' + book.titulo" loading="lazy" />
            <div *ngIf="!book.capaUrl" class="cover-placeholder" aria-hidden="true">
              <span>{{ book.tipo }}</span><strong>{{ book.titulo }}</strong><small>{{ book.autor }}</small>
            </div>
          </div>
          <div class="featured-book-info">
            <span class="book-category">{{ book.tipo }}</span>
            <h3>{{ book.titulo }}</h3>
            <p>{{ book.autor }}</p>
            <span class="book-meta">{{ book.totalPaginas | number }} páginas</span>
          </div>
          <span class="featured-action">Conhecer livro <span aria-hidden="true">→</span></span>
        </a>

        <div class="book-skeleton" *ngIf="loadingBooks" role="status" aria-label="Carregando livros">
          <span></span><i></i><i></i>
        </div>
        <p class="empty-books" *ngIf="!loadingBooks && !booksError && !featuredBooks.length">
          Ainda não há obras disponíveis no acervo. Volte em breve para descobrir novas leituras.
        </p>
      </section>

      <section class="home-features" aria-labelledby="features-heading">
        <div class="home-section-heading">
          <h2 id="features-heading">Acesso rápido</h2>
        </div>
        <div class="feature-grid">
          <a class="feature-card" routerLink="/books">
            <span class="feature-icon" aria-hidden="true">▤</span>
            <span><strong>Livros</strong><small>Explore o catálogo</small></span>
          </a>
          <a class="feature-card" routerLink="/register">
            <span class="feature-icon" aria-hidden="true">◎</span>
            <span><strong>Comunidade</strong><small>Acompanhe grupos de leitura</small></span>
          </a>
          <a class="feature-card" routerLink="/login">
            <span class="feature-icon" aria-hidden="true">✦</span>
            <span><strong>Metas</strong><small>Veja seu progresso de leitura</small></span>
          </a>
        </div>
      </section>
    </main>
  `,
})
export class HomeComponent implements OnInit {
  featuredBooks: Book[] = [];
  loadingBooks = true;
  booksError = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private bookService: BookService,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    if (this.authService.isAuthenticated()) {
      this.router.navigateByUrl('/dashboard');
      return;
    }
    this.loadFeaturedBooks();
  }

  loadFeaturedBooks(): void {
    this.loadingBooks = true;
    this.booksError = '';
    this.bookService.getBooks().subscribe({
      next: (books) => {
        this.featuredBooks = books.slice(0, 3);
        this.loadingBooks = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.featuredBooks = [];
        this.loadingBooks = false;
        this.booksError = 'Não foi possível carregar as leituras agora.';
        this.changeDetector.markForCheck();
      },
    });
  }
}
