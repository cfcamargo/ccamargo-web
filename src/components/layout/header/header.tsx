import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import Settings from "./settings";

export default function Header() {
	return (
		<header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
			<div className="container mx-auto px-6 py-4">
				<div className="flex items-center justify-between">
					{/* Logo and Title */}
					<div className="flex items-center gap-4">
						<div className="flex items-center gap-3">
							<div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-hover rounded-lg flex items-center justify-center">
								<span className="text-white font-bold text-lg">DS</span>
							</div>
							<div>
								<h1 className="text-xl font-bold text-foreground">DevSocial</h1>
							</div>
						</div>
					</div>

					{/* Search */}
					<div className="flex-1 max-w-md mx-8">
						<div className="relative">
							<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
							<Input
								placeholder="Buscar projetos, posts, tecnologias..."
								className="pl-10 bg-muted/50 border-0 focus:bg-card"
							/>
						</div>
					</div>

					{/* Actions */}
					<div className="flex items-center gap-3">
						<Button variant="outline" size="sm">
							<Plus className="w-4 h-4 mr-2" />
							Novo Post
						</Button>

						<Button variant="ghost" size="icon">
							<Settings />
						</Button>

						<Avatar className="w-9 h-9 cursor-pointer ring-2 ring-transparent hover:ring-primary/20 transition-all">
							<AvatarImage src="/placeholder.svg" alt="Profile" />
							<AvatarFallback className="bg-primary text-primary-foreground font-semibold">
								JD
							</AvatarFallback>
						</Avatar>
					</div>
				</div>
			</div>
		</header>
	);
}
