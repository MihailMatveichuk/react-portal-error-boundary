import { useState } from "react";

export function Radar() {
    const [broken, setBroken] = useState(false);

    if (broken) {
        throw new Error("Учебная ошибка радара");
    }

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-teal-50 p-4 text-teal-950">
            <strong>◉ Радар работает</strong>
            <button onClick={() => setBroken(true)}>Сломать радар</button>
        </div>
    );
}
