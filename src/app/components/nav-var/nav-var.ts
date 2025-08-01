import {Component, HostListener} from '@angular/core';

@Component({
  selector: 'app-nav-var',
  imports: [],
  templateUrl: './nav-var.html',
  styleUrl: './nav-var.css'
})
export class NavVar {
  isDesktopMenuVisible = false;
  isMobileMenuVisible = false;
  isScrolling = false;

  toggleDesktopMenu(): void {
    if (window.innerWidth >= 769) {
      this.isDesktopMenuVisible = !this.isDesktopMenuVisible;

      const main = document.querySelector('main');
      const footer = document.querySelector('footer');

      if (main) {
        if (this.isDesktopMenuVisible) {
          main.classList.add('blurred');
        } else {
          main.classList.remove('blurred');
        }
      }

      if (footer) {
        if (this.isDesktopMenuVisible) {
          footer.classList.add('blurred');
        } else {
          footer.classList.remove('blurred');
        }
      }
    }
  }


  toggleMobileMenu(): void {
    if (window.innerWidth < 769) {
      this.isMobileMenuVisible = !this.isMobileMenuVisible;
    }
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth >= 769) {
      this.isMobileMenuVisible = false;
    } else {
      this.isDesktopMenuVisible = false;
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.isScrolling = window.scrollY > 0;
  }
}

