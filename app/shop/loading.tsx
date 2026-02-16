export default function ShopLoading() {
    return (
        <div className="min-h-screen bg-[#fefcfa]">
            {/* Hero Skeleton */}
            <div className="bg-gradient-to-br from-rose-50 via-pink-50/60 to-orange-50/30">
                <div className="container mx-auto px-4 py-14 md:py-20 text-center">
                    <div className="flex items-center justify-center gap-3 mb-5">
                        <span className="h-px w-8 bg-rose-200 animate-pulse" />
                        <div className="w-28 h-3 bg-rose-100 rounded-full animate-pulse" />
                        <span className="h-px w-8 bg-rose-200 animate-pulse" />
                    </div>
                    <div className="w-56 h-10 bg-gray-200/60 rounded-lg mx-auto mb-4 animate-pulse" />
                    <div className="w-80 h-4 bg-gray-100/80 rounded-full mx-auto animate-pulse" />
                    <div className="flex justify-center gap-2 mt-8">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="w-20 h-7 bg-white/80 rounded-full border border-rose-100 animate-pulse" />
                        ))}
                    </div>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-pink-200 to-transparent" />
            </div>

            <div className="container mx-auto px-4 py-8 md:py-10">
                <div className="flex gap-8">
                    {/* Sidebar Skeleton */}
                    <aside className="hidden md:block w-[260px] shrink-0">
                        <div className="bg-white rounded-2xl border border-rose-100/60 p-5 space-y-4">
                            <div className="h-10 bg-rose-50 rounded-xl animate-pulse" />
                            {[...Array(4)].map((_, i) => (
                                <div key={i} className="space-y-2 pt-3 border-t border-rose-100/40">
                                    <div className="h-3.5 w-16 bg-rose-100 rounded animate-pulse" />
                                    <div className="h-8 bg-rose-50 rounded-lg animate-pulse" />
                                    <div className="h-8 bg-rose-50/60 rounded-lg animate-pulse" />
                                </div>
                            ))}
                        </div>
                    </aside>

                    {/* Product Grid Skeleton */}
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-rose-100/60">
                            <div className="h-4 w-24 bg-gray-100 rounded animate-pulse" />
                            <div className="h-10 w-36 bg-gray-100 rounded-xl animate-pulse" />
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                            {[...Array(6)].map((_, i) => (
                                <div
                                    key={i}
                                    className="rounded-2xl border border-rose-100/60 overflow-hidden bg-white"
                                >
                                    <div className="aspect-[3/4] bg-gradient-to-b from-rose-50/50 to-gray-50 animate-pulse" />
                                    <div className="p-4 space-y-2.5">
                                        <div className="h-2.5 w-14 bg-rose-100 rounded animate-pulse" />
                                        <div className="h-4 w-3/4 bg-gray-100 rounded animate-pulse" />
                                        <div className="flex gap-1 mt-1">
                                            {[...Array(3)].map((_, j) => (
                                                <div key={j} className="w-3 h-3 rounded-full bg-gray-100 animate-pulse" />
                                            ))}
                                        </div>
                                        <div className="h-5 w-20 bg-gray-200 rounded animate-pulse" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
