import { Injectable } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { ProgressService } from '../services/progress.service';
import { inject } from '@angular/core';

export const levelGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const progressService = inject(ProgressService);
  const router = inject(Router);
  
  const levelIdParam = route.paramMap.get('id');
  if (!levelIdParam) {
    return router.parseUrl('/levels');
  }

  const levelId = parseInt(levelIdParam, 10);
  let isUnlocked = false;

  progressService.getMaxUnlocked().subscribe(maxUnlocked => {
    isUnlocked = levelId <= maxUnlocked;
  });

  if (!isUnlocked) {
    return router.parseUrl('/levels');
  }

  return true;
};
