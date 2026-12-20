import { createRoot } from "react-dom/client";
import { useState, useEffect, useRef } from "react";
import { ErrorBoundary } from "./ErrorBoundary";
import { Radar } from "./Radar";

function ControlPanel({ protectedRadar = false }) {
    const [energy, setEnergy] = useState(0);

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
                <button onClick={() => setEnergy((value) => value + 1)}>
                    +1 энергия
                </button>
                <strong aria-live="polite">Запас энергии — {energy}</strong>
            </div>
            {protectedRadar ? (
                <ErrorBoundary>
                    <Radar />
                </ErrorBoundary>
            ) : (
                <Radar />
            )}
        </div>
    );
}

export function BoundaryDemo() {
    return (
        <section>
            <h2>2. Что переживёт поломку?</h2>
            <div className="space-y-1 rounded-xl bg-slate-50 p-3">
                <p>
                    <strong>Проблема.</strong> Ошибка в одном радаре может
                    отключить весь пульт.
                </p>
                <p>
                    <strong>Решение.</strong> Обернём только радар в{" "}
                    <code>ErrorBoundary</code> и проверим, что останется
                    доступно.
                </p>
            </div>
            <ol className="list-decimal space-y-1 pl-5">
                <li>Добавь по две единицы энергии на каждом пульте.</li>
                <li>Нажми «Сломать радар» сначала на пульте А, затем на Б.</li>
                <li>
                    Где можно добавить ещё энергии до ремонта? Проверь, затем
                    перезапусти оба примера.
                </li>
            </ol>
            <div className="grid gap-3 sm:grid-cols-2">
                <fieldset className="min-w-0 space-y-3 rounded-xl border border-slate-200 p-3">
                    <legend className="px-1 font-semibold">
                        А · Без ErrorBoundary
                    </legend>
                    <pre className="rounded-lg bg-slate-100 p-2 text-sm">
                        {"<Radar />"}
                    </pre>
                    <IsolatedPanel />
                </fieldset>
                <fieldset className="min-w-0 space-y-3 rounded-xl border border-slate-200 p-3">
                    <legend className="px-1 font-semibold">
                        Б · С ErrorBoundary
                    </legend>
                    <pre className="rounded-lg bg-slate-100 p-2 text-sm">
                        {"<ErrorBoundary>\n  <Radar />\n</ErrorBoundary>"}
                    </pre>
                    <ControlPanel protectedRadar />
                </fieldset>
            </div>
            <a className="text-indigo-700 underline" href="?demo=crash" target="_blank" rel="noopener">
                Открыть приложение без ErrorBoundary
            </a>
        </section>
    );
}

function IsolatedPanel() {
    const container = useRef(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        if (failed) return;
        // Отдельный корень позволяет сломать пульт А, сохранив страницу урока.
        const root = createRoot(container.current, {
            onUncaughtError: () => setFailed(true),
        });
        root.render(<ControlPanel />);
        return () => queueMicrotask(() => root.unmount());
    }, [failed]);

    if (failed) {
        return <button onClick={() => setFailed(false)}>Перезапустить пульт А</button>;
    }
    return <div ref={container} />;
}

export function CrashDemo() {
    return (
        <main className="mx-auto max-w-xl space-y-4 p-6 [&_button]:rounded-lg [&_button]:border [&_button]:p-2">
            <h1 className="text-xl font-bold">Центр управления полётом</h1>
            <ControlPanel />
            <p>Добавь энергию и сломай радар. Чтобы восстановить приложение, обнови вкладку.</p>
        </main>
    );
}
