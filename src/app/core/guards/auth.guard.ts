import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('appUnika_userToken')
    ? localStorage.getItem('appUnika_userToken')
    : sessionStorage.getItem('appUnika_userToken');

  const isLoggedIn = !!token;
  const isAuthPage = ['/login', '/recover-pin'].includes(state.url);

  if (isLoggedIn && isAuthPage) {
    return router.parseUrl('/homepage');
  }

  // If user is NOT logged in and tries to access protected pages → redirect to login
  if (!isLoggedIn && !isAuthPage) {
    return router.parseUrl('/login');
  }

  // Otherwise allow access
  return true;
};