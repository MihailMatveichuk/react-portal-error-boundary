export function ScrollResults({ position, results }) {
    return (
        <>
            <p className="font-mono text-sm">scrollTop = {position} px</p>
            <div className="space-y-1 rounded-xl bg-slate-50 p-3" aria-live="polite">
                <h3 className="font-bold">Сдвинулся ли список из-за автофокуса?</h3>
                <p>Числа показывают, сколько пикселей скрыто над верхним краем списка до открытия окна и перед закрытием. Если второе число меньше, список прокрутился к началу.</p>
                {["inline", "portal"].map(key => {
                    const result = results[key];
                    return (
                        <p key={key}>
                            <strong>{key === "inline" ? "1. Внутри списка" : "2. Через портал"}</strong>
                            {result
                                ? ` — ${result.before} → ${result.after} px. ${result.before === result.after ? "Список остался на месте." : "Список сдвинулся."}`
                                : " — открой и закрой окно."}
                        </p>
                    );
                })}
            </div>
            <details>
                <summary className="cursor-pointer text-indigo-800">Зачем здесь и useState, и createPortal?</summary>
                <p><code>useState</code> хранит выбранный режим. <code>createPortal</code> определяет, где в DOM появится окно. Если поле уже видно, автофокус может обойтись без прокрутки в обоих режимах.</p>
            </details>
        </>
    );
}
