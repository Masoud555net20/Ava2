
import type React from 'react';

export interface Service {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

export interface NavLink {
    name: string;
    href: string;
}
