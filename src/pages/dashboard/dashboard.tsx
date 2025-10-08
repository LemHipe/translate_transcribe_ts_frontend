import { Sidebar } from '@/components/layout/sidebar';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Users, Activity, TrendingUp, Clock } from 'lucide-react';
import { useUser } from '@/hooks/use-user'; // ✅ import the hook

export default function Home() {
	const { user, loading, error } = useUser(); // ✅ use the shared hook

	if (loading) return <span>Loading...</span>;
	if (error) return <span className="text-red-500">Failed to load user</span>;

	const stats = [
		{
			title: 'Total Users',
			value: '2,543',
			change: '+12.5%',
			icon: Users,
			description: 'from last month',
		},
		{
			title: 'Active Sessions',
			value: '1,234',
			change: '+8.2%',
			icon: Activity,
			description: 'currently online',
		},
		{
			title: 'Growth Rate',
			value: '23.5%',
			change: '+4.3%',
			icon: TrendingUp,
			description: 'vs last quarter',
		},
		{
			title: 'Avg. Session',
			value: '12m 34s',
			change: '+2.1%',
			icon: Clock,
			description: 'per user',
		},
	];

	return (
		<div className="flex h-screen overflow-hidden">
			<Sidebar />

			<main className="flex-1 overflow-y-auto">
				<div className="container mx-auto p-8">
					{/* Header */}
					<div className="mb-8">
						<h1 className="text-4xl font-bold text-balance mb-2">
							Welcome back, {user?.name || 'Guest'}
						</h1>
						<p className="text-muted-foreground text-lg">
							Here's what's happening with your platform today.
						</p>
					</div>

					{/* Stats Grid */}
					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
						{stats.map((stat) => (
							<Card key={stat.title}>
								<CardHeader className="flex flex-row items-center justify-between pb-2">
									<CardTitle className="text-sm font-medium text-muted-foreground">
										{stat.title}
									</CardTitle>
									<stat.icon className="h-4 w-4 text-muted-foreground" />
								</CardHeader>
								<CardContent>
									<div className="text-3xl font-bold">{stat.value}</div>
									<p className="text-xs text-muted-foreground mt-1">
										<span className="text-accent font-medium">
											{stat.change}
										</span>{' '}
										{stat.description}
									</p>
								</CardContent>
							</Card>
						))}
					</div>

					{/* Main Content Area */}
					<div className="grid gap-6 lg:grid-cols-2">
						<Card>
							<CardHeader>
								<CardTitle>Recent Activity</CardTitle>
								<CardDescription>
									Latest user interactions and system events
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="space-y-4">
									{[1, 2, 3, 4].map((i) => (
										<div
											key={i}
											className="flex items-center gap-4 pb-4 border-b last:border-0"
										>
											<div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
												<Users className="h-5 w-5 text-muted-foreground" />
											</div>
											<div className="flex-1">
												<p className="text-sm font-medium">
													New user registered
												</p>
												<p className="text-xs text-muted-foreground">
													user{i}@example.com
												</p>
											</div>
											<span className="text-xs text-muted-foreground">
												{i}h ago
											</span>
										</div>
									))}
								</div>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle>Quick Actions</CardTitle>
								<CardDescription>Common tasks and shortcuts</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="grid gap-3">
									<button className="flex items-center gap-3 rounded-lg border border-border p-4 text-left transition-colors hover:bg-accent hover:text-accent-foreground">
										<Users className="h-5 w-5" />
										<div>
											<p className="font-medium">Add New User</p>
											<p className="text-xs text-muted-foreground">
												Create a new user account
											</p>
										</div>
									</button>
									<button className="flex items-center gap-3 rounded-lg border border-border p-4 text-left transition-colors hover:bg-accent hover:text-accent-foreground">
										<Activity className="h-5 w-5" />
										<div>
											<p className="font-medium">View Reports</p>
											<p className="text-xs text-muted-foreground">
												Access analytics and insights
											</p>
										</div>
									</button>
									<button className="flex items-center gap-3 rounded-lg border border-border p-4 text-left transition-colors hover:bg-accent hover:text-accent-foreground">
										<TrendingUp className="h-5 w-5" />
										<div>
											<p className="font-medium">Export Data</p>
											<p className="text-xs text-muted-foreground">
												Download user data and metrics
											</p>
										</div>
									</button>
								</div>
							</CardContent>
						</Card>
					</div>
				</div>
			</main>
		</div>
	);
}
