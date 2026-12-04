import { AppLogoIcon } from '@/components/AppLogoIcon';
export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-neutral-900 dark:bg-neutral-800 p-1">
                <AppLogoIcon className="size-6 text-current" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">TiendaCosmet</span>
            </div>
        </>
    );
}
