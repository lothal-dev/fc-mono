import {
  createRootRoute,
  createRoute,
  createRouter,
  type RouterHistory,
} from "@tanstack/react-router";
import { Layout } from "./components/Layout.tsx";
import { EmiPage } from "./routes/emi.tsx";
import { FdPage } from "./routes/fd.tsx";
import { GstPage } from "./routes/gst.tsx";
import { HomePage } from "./routes/home.tsx";
import { IncomeTaxPage } from "./routes/income-tax.tsx";
import { NscPage } from "./routes/nsc.tsx";
import { NotFoundPage } from "./routes/not-found.tsx";
import { PpfPage } from "./routes/ppf.tsx";
import { RdPage } from "./routes/rd.tsx";
import { SipPage } from "./routes/sip.tsx";
import { SsyPage } from "./routes/ssy.tsx";

const rootRoute = createRootRoute({ component: Layout, notFoundComponent: NotFoundPage });

const routes = [
  createRoute({ getParentRoute: () => rootRoute, path: "/", component: HomePage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/emi", component: EmiPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/fd", component: FdPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/nsc", component: NscPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/ppf", component: PpfPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/rd", component: RdPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/sip", component: SipPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/ssy", component: SsyPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/gst", component: GstPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/income-tax", component: IncomeTaxPage }),
];

const routeTree = rootRoute.addChildren(routes);

export const createAppRouter = (history?: RouterHistory) => createRouter({ routeTree, history });

export const router = createAppRouter();

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
