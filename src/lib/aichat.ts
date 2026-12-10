import { contextKey } from "clarusjs/runtime";

// A gallery preview's namespace for the AI chat screens, so two previews of one screen register their
// composers' editors under different ids. Public: islands read it from the page.
export const aichatNsKey = contextKey<string>("aichatNs", { public: true });
