export function PilotDialog({ mode, before, position, onClose }) {
    const portal = mode === "portal";

    return (
        <div
            className={`${portal ? "fixed" : "absolute"} inset-0 z-30 grid place-items-center overflow-auto overscroll-contain bg-slate-950/60 p-2`}
            onClick={event => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="pilot-title"
                className="grid w-full max-w-sm gap-2 rounded-xl bg-white p-4 text-slate-900 shadow-xl"
                onKeyDown={event => {
                    if (event.key === "Escape") onClose();
                    if (event.key === "Tab") {
                        event.preventDefault();
                        const next = event.target.tagName === "INPUT" ? "button" : "input";
                        event.currentTarget.querySelector(next).focus();
                    }
                }}
            >
                <h3 id="pilot-title" className="font-bold">
                    {portal ? "Портал в body" : "Окно внутри списка"}
                </h3>
                <label className="grid gap-1">
                    Имя пилота
                    <input autoFocus className="rounded-lg border p-2 outline-indigo-600" placeholder="Например, Саша" />
                </label>
                <p className="text-sm" aria-live="polite">До открытия — {before} px. Сейчас — {position} px.</p>
                <button className="cursor-pointer rounded-lg bg-indigo-700 px-3 py-2 text-white" onClick={onClose}>
                    Закрыть
                </button>
            </div>
        </div>
    );
}
