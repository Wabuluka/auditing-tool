import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { NavigationLink, UserRole } from "../../links";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Utility function to filter navigation links based on user role
// Note: Users with null roles are treated as super users (smp_admin) with full access
export function filterLinksByRole(links: NavigationLink[], userRole: UserRole): NavigationLink[] {
  return links.filter(link => link.roles.includes(userRole));
}