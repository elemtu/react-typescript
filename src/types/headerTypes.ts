export interface NavItemType {
  id: number;
  label: string;
  path: string;
}

export interface HeaderProps {
  navItems: NavItemType[];
  //isAuthenticated: boolean;
}
