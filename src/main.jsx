import { createRoot } from "react-dom/client";
import PortalBoundaryLesson from "./PortalBoundary";
import { CrashDemo } from "./PortalBoundary/BoundaryDemo";
import "../index.css";

const crash = new URLSearchParams(location.search).get("demo") === "crash";
createRoot(document.getElementById("root")).render(
    crash ? <CrashDemo /> : <PortalBoundaryLesson />
);
