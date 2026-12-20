import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ModalIntro } from "./modal/ModalIntro";
import { PilotDialog } from "./modal/PilotDialog";
import { RouteStops } from "./modal/RouteStops";
import { ScrollResults } from "./modal/ScrollResults";

export function ModalDemo() {
    const list = useRef(null);
    const trigger = useRef(null);
    const [mode, setMode] = useState(null);
    const [before, setBefore] = useState(0);
    const [position, setPosition] = useState(0);
    const [results, setResults] = useState({});

    function open(event, nextMode) {
        trigger.current = event.currentTarget;
        const start = list.current.scrollTop;
        setBefore(start);
        setPosition(Math.round(start));
        setMode(nextMode);
    }

    function close() {
        const after = Math.round(list.current.scrollTop);
        setResults((previous) => ({
            ...previous,
            [mode]: { before: Math.round(before), after },
        }));
        list.current.scrollTop = before;
        setPosition(Math.round(before));
        setMode(null);
        trigger.current.focus({ preventScroll: true });
    }

    const dialog = (
        <PilotDialog
            mode={mode}
            before={Math.round(before)}
            position={position}
            onClose={close}
        />
    );

    return (
        <section>
            <ModalIntro />
            <div className="flex flex-wrap gap-2">
                <button onClick={(event) => open(event, "inline")}>
                    1. Внутри списка
                </button>
                <button onClick={(event) => open(event, "portal")}>
                    2. Через портал
                </button>
            </div>
            <div
                ref={list}
                onScroll={(event) =>
                    setPosition(Math.round(event.currentTarget.scrollTop))
                }
                className={`relative h-64 rounded-xl bg-slate-100 ${mode ? "overflow-hidden" : "overflow-auto"}`}
            >
                <RouteStops />
                {mode === "inline" && dialog}
                {mode === "portal" && createPortal(dialog, document.body)}
            </div>
            <ScrollResults position={position} results={results} />
        </section>
    );
}
