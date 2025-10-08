import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Settings, LogOut, User } from 'lucide-react';
import { useUser } from '@/hooks/use-user';
import { useLogout } from '@/hooks/use-logout';

export function UserProfile() {
	const { user, loading, error } = useUser();
	const { logout } = useLogout();

	if (loading) return <span>Loading...</span>;
	if (error) return <span className='text-red-500'>Failed to load user</span>;

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant='ghost'
					className='w-full justify-start gap-3 px-3 py-6 hover:bg-sidebar-accent'
				>
					<Avatar className='h-10 w-10'>
						<AvatarImage
							src='/diverse-user-avatars.png'
							alt={user?.name || 'User'}
						/>
						<AvatarFallback className='bg-sidebar-primary text-sidebar-primary-foreground'>
							{user?.name
								?.split(' ')
								.map((n) => n[0])
								.join('') || 'JD'}
						</AvatarFallback>
					</Avatar>
					<div className='flex flex-col items-start text-left'>
						<span className='text-sm font-medium text-sidebar-foreground'>
							{user?.name || 'John Doe'}
						</span>
						<span className='text-xs text-sidebar-foreground/60'>
							{user?.email || 'john@example.com'}
						</span>
					</div>
				</Button>
			</DropdownMenuTrigger>

			<DropdownMenuContent align='end' className='w-56'>
				<DropdownMenuLabel>My Account</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuItem>
					<User className='mr-2 h-4 w-4' />
					<span>Profile</span>
				</DropdownMenuItem>
				<DropdownMenuItem>
					<Settings className='mr-2 h-4 w-4' />
					<span>Settings</span>
				</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem
					className='text-destructive cursor-pointer'
					onClick={logout} // ✅ logout on click
				>
					<LogOut className='mr-2 h-4 w-4' />
					<span>Log out</span>
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
