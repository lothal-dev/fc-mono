import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { Layout } from "./components/Layout.tsx";
import { pageTitle } from "./page-title.ts";
import { EmiPage } from "./routes/emi.tsx";
import { FdPage } from "./routes/fd.tsx";
import { GstPage } from "./routes/gst.tsx";
import { HomePage } from "./routes/home.tsx";
import { IncomeTaxPage } from "./routes/income-tax.tsx";
import { NscPage } from "./routes/nsc.tsx";
import { PpfPage } from "./routes/ppf.tsx";
import { SipPage } from "./routes/sip.tsx";

const rootRoute = createRootRoute({ component: Layout });

const routes = [
  createRoute({ getParentRoute: () => rootRoute, path: "/", component: HomePage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/emi", component: EmiPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/fd", component: FdPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/nsc", component: NscPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/ppf", component: PpfPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/sip", component: SipPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/gst", component: GstPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/income-tax", component: IncomeTaxPage }),
];

export const router = createRouter({ routeTree: rootRoute.addChildren(routes) });

// Set the title for the page the visit starts on, then follow client-side navigation.
document.title = pageTitle(router.state.location.pathname);
router.subscribe("onResolved", ({ toLocation }) => {
  document.title = pageTitle(toLocation.pathname);
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
