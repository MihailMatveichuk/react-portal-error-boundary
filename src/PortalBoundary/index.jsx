import { NoticeDemo } from "./NoticeDemo";
import { ModalDemo } from "./ModalDemo";
import { PortalDemo, PortalKeyDemo } from "./PortalDemo";
import { BoundaryDemo } from "./BoundaryDemo";
import { PortalBoundaryDemo } from "./PortalBoundaryDemo";

export default function PortalBoundaryLesson() {
    return (
        <main className="min-h-screen bg-slate-100 p-3 sm:p-6">
            <div className="mx-auto grid max-w-3xl gap-5 text-slate-900 [&_section]:space-y-3 [&_section]:rounded-2xl [&_section]:bg-white [&_section]:p-5 [&_section]:shadow-sm [&_h2]:text-lg [&_h2]:font-semibold [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-1.5 [&_button:hover]:brightness-90">
                <h1 className="text-2xl font-bold">createPortal и ErrorBoundary</h1>
                <PortalDemo />
                <PortalKeyDemo />
                <ModalDemo />
                <NoticeDemo />
                <BoundaryDemo />
                <PortalBoundaryDemo />
            </div>
        </main>
    );
}
