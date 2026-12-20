import { useState } from "react";
import { createPortal } from "react-dom";
import { ErrorBoundary } from "./ErrorBoundary";
import { Radar } from "./Radar";

export function PortalBoundaryDemo() {
    const [target, setTarget] = useState(null);

    return (
        <section>
            <h2>3. Где появится запасной экран?</h2>
            <div className="space-y-1 rounded-xl bg-slate-50 p-3">
                <p>
                    <strong>Проблема.</strong> Радар нужно показать на Луне и
                    сохранить защиту от ошибок, которую мы настроили на Земле.
                </p>
                <p>
                    <strong>Решение.</strong> <code>createPortal</code> выводит
                    радар на Луне. В дереве React радар остаётся внутри{" "}
                    <code>ErrorBoundary</code>, поэтому граница по-прежнему
                    ловит ошибки его отрисовки.
                </p>
            </div>
            <p>Предскажи, где появится кнопка перезапуска, и сломай радар.</p>
            <div className="space-y-2 rounded-xl bg-indigo-50 p-4">
                <h3 className="font-semibold">Земля · ErrorBoundary</h3>
                <ErrorBoundary fallback={<p>Something was wrong!!!</p>}>
                    {target && createPortal(<Radar />, target)}
                </ErrorBoundary>
            </div>
            <div className="space-y-2 rounded-xl border border-dashed border-slate-400 p-4">
                <h3 className="font-semibold">Луна · приёмник портала</h3>
                <div
                    ref={setTarget}
                    className="empty:after:content-['Нет_сигнала']"
                />
            </div>
            <details>
                <summary className="cursor-pointer text-indigo-800">
                    Почему так получилось?
                </summary>
                <p>
                    Радар по-прежнему потомок границы в React. При ошибке
                    граница заменяет весь портал запасным экраном на Земле.
                </p>
            </details>
        </section>
    );
}
