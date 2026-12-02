export default function CurrentWeatherCardSkeleton() {
    return (
        <div className="flex flex-row justify-between w-150 h-45 items-center bg-linear-to-r from-white to-orange-100 p-8 rounded-3xl drop-shadow-xl animate-pulse">
            <div className="flex-1 space-y-5">
                <div className="h-18 w-3/6 rounded-xl bg-slate-300" />
                <div className="h-4 w-2/5 rounded bg-slate-300" />
            </div>
            <div className="h-24 w-24 rounded-xl bg-slate-300" />
        </div>
    );
};