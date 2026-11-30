import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <main class="login-shell">
      <section class="login-card">
        <div class="header">
          <div class="brand-lockup" aria-label="Breadle logo">
            <span class="brand-mark" aria-hidden="true">
              <span class="page page-one"></span>
              <span class="page page-two"></span>
              <span class="page page-three"></span>
            </span>
            <span class="brand-name">BREADLE</span>
          </div>
          <h1>Entrar</h1>
        </div>

        <form (ngSubmit)="submit()">
          <label>
            <span>E-mail</span>
            <input type="email" [(ngModel)]="email" name="email" placeholder="seu@email.com" required />
          </label>

          <label>
            <span>Senha</span>
            <input type="password" [(ngModel)]="senha" name="senha" placeholder="••••••••" required />
          </label>

          <a routerLink="/forgot-password" class="forgot-link">Esqueci minha senha</a>
          <button type="submit" [disabled]="loading">{{ loading ? 'Entrando...' : 'Entrar' }}</button>
          <p class="hint" *ngIf="message" role="status" aria-live="polite">{{ message }}</p>
        </form>

        <div class="footer-links">
          <a routerLink="/register" class="secondary-link">Criar conta</a>
          <a routerLink="/" class="back-link">← Home</a>
        </div>
      </section>
    </main>
  `,
  styles: [
    `
      :host { display: block; }
      .login-shell {
        min-height: calc(100vh - var(--breadle-header-height) - 13rem);
        display: grid;
        place-items: center;
        background: linear-gradient(110deg, #000 30%, #1717a8 100%);
        padding: 2rem 1rem;
      }
      .login-card {
        width: min(375px, 100%);
        min-width: 0;
        background: rgba(255, 255, 255, .22);
        border: 1px solid rgba(255, 255, 255, .16);
        border-radius: 2rem;
        padding: 2rem clamp(1.4rem, 5vw, 3rem);
        backdrop-filter: blur(7px);
        box-shadow: 0 24px 70px rgba(0,0,0,.38);
      }
      .header {
        margin-bottom: 1.2rem;
        text-align: center;
      }
      .brand-lockup {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.3rem;
        margin-bottom: 1rem;
      }
      .brand-mark { position: relative; display: block; width: 84px; height: 66px; }
      .page {
        position: absolute;
        display: block;
        width: 62px;
        height: 38px;
        border: 3px solid var(--breadle-gold);
        border-bottom: none;
        border-radius: 10px 10px 0 0;
        background: rgba(214,169,74,0.03);
      }
      .page-one { left: 9px; top: 14px; transform: rotate(-16deg); }
      .page-two { left: 15px; top: 10px; transform: rotate(-8deg); }
      .page-three { left: 22px; top: 6px; transform: rotate(-1deg); }
      .brand-name {
        font-size: clamp(1.8rem, 7vw, 2.45rem);
        letter-spacing: 0.04em;
        color: var(--breadle-text);
        font-weight: 700;
      }
      h1 { margin: 0 0 1.2rem; color: var(--breadle-text); font-size: clamp(1.8rem, 2vw, 2.3rem); }
      form {
        display: grid;
        gap: 1rem;
        min-width: 0;
      }
      label { display: grid; min-width: 0; gap: 0.45rem; color: #fff; font-size: .82rem; font-weight: 600; }
      input {
        width: 100%;
        min-width: 0;
        min-height: 2.75rem;
        padding: 0.75rem 1rem;
        border-radius: .2rem;
        border: 0;
        font-size: 1rem;
        color: #fff;
        background: rgba(255,255,255,.32);
      }
      input::placeholder { color: rgba(255,255,255,.72); }
      input:focus { outline: 2px solid var(--breadle-gold); outline-offset: 1px; }
      button {
        width: 100%;
        min-height: 2.9rem;
        border: 1px solid rgba(255,255,255,.18);
        padding: 0.75rem 1rem;
        border-radius: 999px;
        background: rgba(255,255,255,.32);
        color: #fff;
        font-weight: 800;
        cursor: pointer;
        transition: background var(--breadle-motion-fast), transform var(--breadle-motion-fast);
      }
      button:hover:not(:disabled) { background: rgba(255,255,255,.48); transform: translateY(-1px); }
      button:disabled { opacity: .65; cursor: wait; }
      .footer-links {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 1rem;
        gap: 1rem;
      }
      .forgot-link {
        justify-self: end;
        color: #fff;
        font-size: .9rem;
        font-weight: 700;
        text-decoration: underline;
        text-underline-offset: .2rem;
      }
      .back-link,
      .secondary-link {
        color: var(--breadle-text-secondary);
        text-decoration: none;
        font-weight: 700;
      }
      .back-link:hover, .secondary-link:hover, .forgot-link:hover { color: var(--breadle-gold); }
      .hint {
        margin: 0;
        color: #fff;
        font-weight: 700;
        line-height: 1.45;
      }
      @media (max-width: 480px) {
        .login-shell { padding: 1.5rem 1rem; }
        .login-card { border-radius: 1.5rem; }
        .brand-mark { width: 3.6rem; height: 3rem; flex: 0 0 3.6rem; }
        .page { width: 2.7rem; height: 1.7rem; border-width: 2px; }
        .page-one { left: .35rem; top: .62rem; }
        .page-two { left: .6rem; top: .43rem; }
        .page-three { left: .85rem; top: .25rem; }
        .brand-name { font-size: clamp(1.35rem, 6vw, 1.8rem); letter-spacing: .03em; white-space: nowrap; }
      }
    `,
  ],
})
export class LoginComponent {
  email = '';
  senha = '';
  loading = false;
  message = '';

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private changeDetector: ChangeDetectorRef,
  ) {
    if (this.route.snapshot.queryParamMap.get('sessionExpired') === 'true') {
      this.message = 'Sua sessão expirou. Entre novamente para continuar.';
    }
  }

  submit(): void {
    if (!this.email || !this.senha) {
      this.message = 'Preencha e-mail e senha para continuar.';
      return;
    }

    this.loading = true;
    this.message = '';

    this.authService.login({ email: this.email, senha: this.senha }).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigateByUrl('/dashboard');
      },
      error: (error: unknown) => {
        this.loading = false;
        this.message = this.getLoginErrorMessage(error);
        this.changeDetector.markForCheck();
      },
    });
  }

  private getLoginErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'Não foi possível conectar ao servidor do Breadle. Confirme se o backend está em execução e tente novamente.';
      }
      if (error.status === 401) {
        return error.error?.message ?? 'E-mail ou senha inválidos.';
      }
      if (typeof error.error?.message === 'string') {
        return error.error.message;
      }
    }

    return 'Não foi possível entrar agora. Tente novamente.';
  }
}
