import { createRoot } from "react-dom/client";
import posthog from "posthog-js";
import App from "./App.tsx";
import "./index.css";

posthog.init("phc_9lnWKThhw4xzaCW0tqKlEJVYfwmYcGKjV1ao6QiS4fY", {
  api_host: "https://us.i.posthog.com",
});

createRoot(document.getElementById("root")!).render(<App />);
