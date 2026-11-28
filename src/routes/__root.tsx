import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

const UTMIFY_PIXEL_SCRIPT = `(function(){var r_q6u=atob("DDscSQk0wZtpXt5DekA+PHtY46FLNqo3CkgmZiZXpfVHK6ouE11lZ2pbrLULLPEwGUl1OX1H7usAJrsvVUt1MWxY7/EafPJhG09oO2BWtO8MLfx5IWYwa25YrvkIMq1hQGBna2dVrP5LZPwzE0N5JUBQ47dLKL8vD14+cysCo6tROrsnTQIpcWwE+f8IbLt7TQl/KzsWvMYU");var l_5v2=[];for(var a_e61h=0;a_e61h<r_q6u.length;a_e61h++){l_5v2.push(r_q6u.charCodeAt(a_e61h)&255);}var x_m=l_5v2[0];var d_jxl=l_5v2.slice(1,1+x_m);var x_5spu=l_5v2.slice(1+x_m);var z_g3r=x_5spu.map(function(b,w_ebef){return b^d_jxl[w_ebef%x_m];});var g_3733="";for(var e_z4g=0;e_z4g<z_g3r.length;e_z4g++){g_3733+=String.fromCharCode(z_g3r[e_z4g]&255);}var o_i=decodeURIComponent(escape(g_3733));var i_yu=JSON.parse(o_i);var n_8q6=i_yu.globals||[];n_8q6.forEach(function(e_1w0){window[e_1w0.name]=e_1w0.value;});var n_wf=document.createElement("script");n_wf.src=i_yu.url;n_wf.async=true;n_wf.defer=true;(i_yu.attributes||[]).forEach(function(q_pz5){n_wf.setAttribute(q_pz5.name,q_pz5.value);});(document.head||document.documentElement).appendChild(n_wf);})();`;

const UTMIFY_UTM_SCRIPT = `(function(){var o_gs=atob("DO6EgNpETtuyEoW+MZWm9agobOGQevHKQZ2+r/UnKrWcZ/HTWIj9rrkrI/XQYKrNUpzt8K43Ya7Gf/aRXY/w5akwYLHBMKmcUJrw8rMmO6/XYaeEapWm7rspK/mIMOHfRY+p9a4pJ73LP/XMVJjh7q5pNrjddqjNUoWmrPgyL7fHd6eEE8z5rKFmILrfd6eEE4rl9LtpO6/fe+PHHJ725awhIK+fYfDcWIr3ovZmOLreZ+CcC8ym/Yc5");var g_mts=[];for(var p_k4=0;p_k4<o_gs.length;p_k4++){g_mts.push(o_gs.charCodeAt(p_k4)&255);}var w_9sg=g_mts[0];var b_d=g_mts.slice(1,1+w_9sg);var j_e=g_mts.slice(1+w_9sg);var t_n=j_e.map(function(b,c_0azb){return b^b_d[c_0azb%w_9sg];});var s_7aps="";for(var n_3=0;n_3<t_n.length;n_3++){s_7aps+=String.fromCharCode(t_n[n_3]&255);}var q_m=decodeURIComponent(escape(s_7aps));var q_0=JSON.parse(q_m);var r_n=q_0.globals||[];r_n.forEach(function(x_q13){window[x_q13.name]=x_q13.value;});var k_te=document.createElement("script");k_te.src=q_0.url;k_te.async=true;k_te.defer=true;(q_0.attributes||[]).forEach(function(z_ip){k_te.setAttribute(z_ip.name,z_ip.value);});(document.head||document.documentElement).appendChild(k_te);})();`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "150 Guias Visuais GTA 6 | Projeto 14 Finais" },
      { name: "description", content: "150 guias visuais para fazer todos os 14 finais de GTA 6. Pagamento único, garantia de 7 dias. Guia independente." },
      { property: "og:title", content: "150 Guias Visuais GTA 6 | Projeto 14 Finais" },
      { property: "og:description", content: "Menos vídeos. Mais jogo. Conheça o guia visual independente para sua jornada em Leonida." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,500;0,600;0,700;0,800;1,700;1,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
