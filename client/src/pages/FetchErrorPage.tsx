export default function FetchErrorPage() {
    return (
        <div className="flex flex-col items-center justify-center w-full gap-2">
            <h1 className="text-4xl font-semibold">Something went wrong!</h1>
            <p className="text-sm text-secondary">
                We couldn't load the requested data. Please check your connection and try again.
            </p>
        </div>
    );
}