'use client'; // optional, harmless even in Vite

import { Users, Home, BarChart3 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { UserProfile } from './common/user-profile';
import { useUser } from '@/hooks/use-user';

// ✅ use `allowedRoles` for clarity
const navigation = [
	{
		name: 'Dashboard',
		href: '/Home',
		icon: Home,
		allowedRoles: ['ADMIN', 'USER'],
	},
	{
		name: 'User Management',
		href: '/UserManagement',
		icon: Users,
		allowedRoles: ['ADMIN'],
	},
	{
		name: 'Analytics',
		href: '/Analytics',
		icon: BarChart3,
		allowedRoles: ['ADMIN', 'USER'],
	},
];

export function Sidebar() {
	const location = useLocation();
	const pathname = location.pathname;
	const { user, loading } = useUser();
	console.log('Current user:', user);

	// 🌀 Show placeholder while loading user info
	if (loading) {
		return (
			<div className='flex h-screen w-64 items-center justify-center bg-sidebar text-sidebar-foreground'>
				<p>Loading...</p>
			</div>
		);
	}

	// 🚫 If no user, restrict access
	if (!user) {
		return (
			<div className='flex h-screen w-64 items-center justify-center bg-sidebar text-sidebar-foreground'>
				<p>Not authorized</p>
			</div>
		);
	}

	// ✅ Filter navigation based on user's role
	const allowedNav = navigation.filter((item) =>
		item.allowedRoles.includes(user.role)
	);

	return (
		<div className='flex h-screen w-64 flex-col bg-sidebar text-sidebar-foreground'>
			<div className='flex h-16 items-center border-b border-sidebar-border px-6'>
				<h1 className='text-xl font-semibold'>Admin Hub</h1>
			</div>

			<nav className='flex-1 space-y-1 px-3 py-4'>
				{allowedNav.map((item) => {
					const isActive = pathname === item.href;
					return (
						<Link
							key={item.name}
							to={item.href}
							className={cn(
								'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
								isActive
									? 'bg-sidebar-primary text-sidebar-primary-foreground'
									: 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
							)}
						>
							<item.icon className='h-5 w-5' />
							{item.name}
						</Link>
					);
				})}
			</nav>

			<div className='border-t border-sidebar-border'>
				<UserProfile />
			</div>
		</div>
	);
}
