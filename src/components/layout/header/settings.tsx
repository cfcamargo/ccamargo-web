import BrasilFlag from "@/components/icons/brasilFlag";
import UsaFlag from "@/components/icons/usaFlag";

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useLanguage } from "@/contexts/language/language-provider";
import { useTheme } from "@/contexts/theme/theme-provider";
import { MonitorCog, Moon, Settings as SettingIcon, Sun } from "lucide-react";
import { headerTranslates } from "./translates";

export default function Settings() {
	const { theme, setTheme } = useTheme();
	const { language, setLanguage } = useLanguage();

	return (
		<Dialog>
			<DialogTrigger>
				<SettingIcon />
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{headerTranslates[language].pageSettings}</DialogTitle>
					<DialogDescription>
						{headerTranslates[language].pageSettingsDescription}
					</DialogDescription>
				</DialogHeader>
				<div className="flex flex-col gap-4">
					<div className="flex items-center justify-between">
						<span className="text-sm font-medium">
							{headerTranslates[language].theme}
						</span>
						<div className="flex items-center gap-2">
							<ToggleGroup type="single" value={theme}>
								<ToggleGroupItem
									value="dark"
									aria-label="Toggle dark"
									onClick={() => setTheme("dark")}
								>
									<Moon />
								</ToggleGroupItem>
								<ToggleGroupItem
									value="light"
									aria-label="Toggle ligth"
									onClick={() => setTheme("light")}
								>
									<Sun />
								</ToggleGroupItem>
								<ToggleGroupItem
									value="system"
									aria-label="Toggle system"
									onClick={() => setTheme("system")}
								>
									<MonitorCog />
								</ToggleGroupItem>
							</ToggleGroup>
						</div>
					</div>
				</div>
				<div className="flex flex-col gap-4">
					<div className="flex items-center justify-between">
						<span className="text-sm font-medium">
							{headerTranslates[language].language}
						</span>
						<div className="flex items-center gap-2">
							<Select value={language} onValueChange={setLanguage}>
								<SelectTrigger className="w-[180px]">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="pt-BR">
										<BrasilFlag />
										<span>Português-BR</span>
									</SelectItem>
									<SelectItem value="en-US">
										<UsaFlag />
										<span>Inglês-US</span>
									</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}
