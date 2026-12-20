import { useState } from "react";
import { createPortal } from "react-dom";

function Notice({ message, portal, onClose }) {
    const position = portal
        ? "fixed bottom-4 right-4"
        : "absolute bottom-4 -right-28";
    const notice = (
        <div
            className={`${position} z-20 flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-xl bg-emerald-100 px-4 py-3 text-emerald-950 shadow-lg`}
        >
            <span role="status">{message}</span>
            {portal && (
                <button
                    className="cursor-pointer rounded border px-2"
                    aria-label="Закрыть уведомление"
                    onClick={onClose}
                >
                    ×
                </button>
            )}
            <div id="notice-demo-close" />
        </div>
    );

    return portal ? createPortal(notice, document.body) : notice;
}

export function NoticeDemo() {
    const [mode, setMode] = useState("inline");

    return (
        <section id="notice-demo" className="pb-24!">
            <h2>1.4. Куда пропал конец уведомления?</h2>
            <div className="space-y-1 rounded-xl bg-slate-50 p-3">
                <p>
                    <strong>Проблема.</strong> Рамка снимка с{" "}
                    <code>overflow: hidden</code> обрезает конец сообщения о
                    сохранении.
                </p>
                <p>
                    <strong>Решение.</strong> <code>createPortal</code> выводит
                    уведомление за пределами рамки, а{" "}
                    <code>position: fixed</code> удерживает его в углу окна
                    браузера.
                </p>
            </div>
            <p>
                Переключи режим и посмотри в правый нижний угол окна браузера.
            </p>
            <div className="flex flex-wrap gap-2">
                <button
                    aria-pressed={mode === "inline"}
                    className="aria-pressed:bg-indigo-700 aria-pressed:text-white"
                    onClick={() => setMode("inline")}
                >
                    Внутри снимка
                </button>
                <button
                    aria-pressed={mode === "portal"}
                    className="aria-pressed:bg-indigo-700 aria-pressed:text-white"
                    onClick={() => setMode("portal")}
                >
                    Через портал
                </button>
            </div>
            <div className="relative h-48 overflow-hidden rounded-2xl bg-linear-to-br from-slate-950 to-indigo-900">
                <span className="absolute top-4 right-4 font-mono text-xs text-indigo-100">
                    ЛУНА / 01
                </span>
                <div
                    aria-hidden="true"
                    className="absolute top-6 left-4 size-36 rounded-full bg-slate-200 shadow-[inset_-28px_-12px_18px_#64748b,0_0_40px_#c7d2fe55]"
                >
                    <div className="absolute top-6 left-9 size-8 rounded-full bg-slate-400/40" />
                    <div className="absolute top-16 left-5 size-4 rounded-full bg-slate-400/40" />
                    <div className="absolute top-20 left-16 size-10 rounded-full bg-slate-400/40" />
                </div>
                {mode && (
                    <Notice
                        message="Снимок Луны сохранён!"
                        portal={mode === "portal"}
                        onClose={() => setMode(null)}
                    />
                )}
            </div>
            <p className="text-sm text-slate-600">
                {mode === "portal" &&
                    "Уведомление в body. Прокрути страницу — оно останется в углу окна."}
                {mode === "inline" &&
                    "У снимка стоит overflow: hidden. Всё, что выходит за его рамку, скрыто."}
                {!mode &&
                    "Уведомление закрыто. Выбери режим, чтобы повторить опыт."}
            </p>
        </section>
    );
}
