import { Inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';

export const adminGuard: CanActivateChildFn = (childRoute, state) => {
  const router = Inject(Router);
  if ('admin_token' in localStorage) {
    return true;
  } else {
    router.navigates(['/login']);
    return false;
  }
};
