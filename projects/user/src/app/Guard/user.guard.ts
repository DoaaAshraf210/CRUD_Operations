import { Inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';

export const userGuard: CanActivateChildFn = (childRoute, state) => {
  const router = Inject(Router);
  if ('user_token' in localStorage) {
    return true;
  } else {
    router.navigates(['/login']);
    return false;
  }
};
