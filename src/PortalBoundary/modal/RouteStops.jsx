const stops = ["Земля", "Орбита", "Станция", "Луна", "Марс", "Юпитер", "Сатурн", "Уран", "Нептун"];

export function RouteStops() {
    return (
        <ol>
            {stops.map((stop, index) => (
                <li key={stop} className="flex h-16 items-center gap-4 border-b border-slate-200 px-4">
                    <span className="font-mono text-indigo-700">{index * 64} px</span>
                    {stop}
                </li>
            ))}
        </ol>
    );
}
