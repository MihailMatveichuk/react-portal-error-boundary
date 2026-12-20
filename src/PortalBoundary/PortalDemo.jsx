import { useState } from "react";
import { createPortal } from "react-dom";

export function PortalDemo() {
    const [target, setTarget] = useState(null);
    const [away, setAway] = useState(false);
    const [clicks, setClicks] = useState(0);

    const star = (
        <button className="bg-indigo-700 text-white">★ Собрать звезду</button>
    );

    return (
        <section>
            <h2>1.1. Куда прилетит звезда?</h2>
            <div className="space-y-1 rounded-xl bg-slate-50 p-3">
                <p>
                    <strong>Проблема.</strong> Кнопку нужно показать на Луне, а
                    считать нажатия должен обработчик на Земле.
                </p>
                <p>
                    <strong>Решение.</strong> <code>createPortal</code> выводит
                    кнопку в другом месте страницы и сохраняет её связь с Землёй
                    в дереве React.
                </p>
            </div>
            <p>
                Собери звезду, отправь кнопку на Луну и нажми её снова.
                Изменится ли счётчик на Земле?
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
                <div
                    className="space-y-2 rounded-xl bg-indigo-50 p-4"
                    onClick={() => setClicks((count) => count + 1)}
                >
                    <h3 className="font-semibold">Земля · родитель в React</h3>
                    <p aria-live="polite">
                        Клики на Земле или её детях — {clicks}
                    </p>
                    {away && target ? createPortal(star, target) : star}
                </div>
                <div className="space-y-2 rounded-xl border border-dashed border-slate-400 p-4">
                    <h3 className="font-semibold">Луна · другой узел DOM</h3>
                    <div ref={setTarget} />
                    {!away && <p>Место для кнопки</p>}
                </div>
            </div>
            <button onClick={() => setAway(!away)}>
                {away ? "Вернуть на Землю" : "Отправить на Луну"}
            </button>
            <p className="text-sm text-indigo-800">
                {away
                    ? "Кнопка в DOM Луны. Клик по ней всё ещё доходит до Земли в React."
                    : "Сейчас кнопка внутри Земли и в React, и в DOM."}
            </p>
        </section>
    );
}

function PilotName() {
    const [name, setName] = useState("");
    const [checks, setChecks] = useState(0);

    return (
        <div className="grid gap-3">
            <label className="grid gap-1">
                Имя пилота
                <input
                    className="min-w-0 rounded-lg border bg-white p-2"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Поле пустое"
                />
            </label>
            <button onClick={() => setChecks((n) => n + 1)}>
                Проверить связь
            </button>
            <strong aria-live="polite">Проверок связи — {checks}</strong>
        </div>
    );
}

function PortalExample({ title, portalKey, previousKey }) {
    const [target, setTarget] = useState(null);
    const changed = previousKey !== portalKey;

    return (
        <fieldset className="min-w-0 space-y-3 rounded-xl border border-slate-200 p-3">
            <legend className="px-1 font-semibold">{title}</legend>
            <p className="font-mono">
                key = {previousKey != null && <>{previousKey} → </>}
                <strong>{portalKey}</strong>
                <span className="ml-2 font-sans text-sm">
                    {previousKey != null && (changed ? "изменился" : "тот же")}
                </span>
            </p>
            <code className="block rounded-lg bg-slate-100 p-2 text-sm">
                createPortal(&lt;PilotName /&gt;, target,{" "}
                <mark className="rounded bg-amber-200 px-1">{portalKey}</mark>)
            </code>
            <div ref={setTarget} />
            {target && createPortal(<PilotName />, target, portalKey)}
        </fieldset>
    );
}

export function PortalKeyDemo() {
    const [keyB, setKeyB] = useState(1);

    return (
        <section>
            <h2>1.2. Как React узнаёт портал по ключу?</h2>
            <p>
                <strong>Проблема.</strong> Мы обновляем экран. Как сохранить
                черновик одной формы и начать другую с чистого листа?
            </p>
            <p>
                <strong>Решение.</strong> Третий аргумент{" "}
                <code>createPortal</code> — ключ <code>key</code>. По нему React
                узнаёт, тот ли это портал.
            </p>
            <ol className="list-decimal space-y-1 pl-5">
                <li>Введи «Саша» в оба поля.</li>
                <li>
                    В каждой форме дважды нажми «Проверить связь». В обеих
                    формах должно быть по 2 проверки.
                </li>
                <li>
                    Измени ключ Б. Сравни имена и оба счётчика. Затем проверь
                    связь по разу в каждой форме.
                </li>
            </ol>
            <div className="grid gap-3 sm:grid-cols-2">
                <PortalExample
                    title="А · Постоянный ключ"
                    previousKey={keyB > 1 ? 1 : null}
                    portalKey={1}
                />
                <PortalExample
                    title="Б · Меняем ключ"
                    previousKey={keyB > 1 ? keyB - 1 : null}
                    portalKey={keyB}
                />
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <button
                    className="bg-indigo-700 text-white"
                    onClick={() => setKeyB((n) => n + 1)}
                >
                    Изменить ключ Б с {keyB} на {keyB + 1}
                </button>
            </div>
            <div className="space-y-2" aria-live="polite">
                {keyB > 1 && (
                    <div className="space-y-2 rounded-xl bg-indigo-50 p-3">
                        <p>
                            <strong>А · 1 → 1.</strong> React узнал прежний
                            портал и сохранил имя и число проверок.
                        </p>
                        <p>
                            <strong>
                                Б · {keyB - 1} → {keyB}.
                            </strong>{" "}
                            React создал форму заново. При смене ключа имя
                            очистилось, а счётчик сбросился до 0.
                        </p>
                        <code className="block text-sm">
                            const [name, setName] = useState("")
                        </code>
                        <code className="block text-sm">
                            const [checks, setChecks] = useState(0)
                        </code>
                    </div>
                )}
            </div>
        </section>
    );
}
