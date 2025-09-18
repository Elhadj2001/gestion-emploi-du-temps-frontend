import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

export const roleGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');

  if (!token) {
    // Si pas de token, on redirige vers la page de connexion
    router.navigate(['/login']);
    return false;
  }

  // On décode le token pour lire le rôle
  const decodedToken: any = jwtDecode(token);
  const userRole = decodedToken.role;

  // On récupère les rôles autorisés pour cette route
  const expectedRoles = route.data['roles'];

  // On vérifie si le rôle de l'utilisateur est dans la liste des rôles autorisés
  if (!expectedRoles || !expectedRoles.includes(userRole)) {
    // Si le rôle ne correspond pas, on redirige vers la page de connexion
    router.navigate(['/login']);
    return false;
  }

  // Si tout est bon, on autorise l'accès
  return true;
};