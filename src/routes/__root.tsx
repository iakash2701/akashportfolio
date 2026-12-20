import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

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

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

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
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Akash I | AI & ML Student | Machine Learning, Computer Vision & Data Analytics" },
      {
        name: "description",
        content:
          "Portfolio of Akash I — B.Tech Artificial Intelligence & Machine Learning student at Panimalar Engineering College. Specializing in Python, Machine Learning, Deep Learning, Computer Vision, and Data Analytics.",
      },
      { name: "author", content: "Akash I" },
      { name: "robots", content: "index, follow" },
      {
        name: "keywords",
        content:
          "Akash I, AI and Machine Learning, Deep Learning, Computer Vision, Data Analytics, Python Developer, Portfolio, Panimalar Engineering College",
      },
      { property: "og:site_name", content: "Akash I Portfolio" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Akash I | AI & ML Student | Machine Learning, Computer Vision & Data Analytics" },
      {
        property: "og:description",
        content:
          "Portfolio of Akash I — B.Tech Artificial Intelligence & Machine Learning student specializing in Machine Learning, Computer Vision, and Data Analytics.",
      },
      { property: "og:url", content: "https://akashportfolio-7.vercel.app/" },
      { property: "og:image", content: "https://akashportfolio-7.vercel.app/og-image.png" },
      { property: "og:image:alt", content: "Akash I - AI & Machine Learning Portfolio Preview" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@iakash2701" },
      { name: "twitter:creator", content: "@iakash2701" },
      { name: "twitter:title", content: "Akash I | AI & ML Student | Machine Learning, Computer Vision & Data Analytics" },
      {
        name: "twitter:description",
        content:
          "Portfolio of Akash I — B.Tech Artificial Intelligence & Machine Learning student specializing in Machine Learning, Computer Vision, and Data Analytics.",
      },
      { name: "twitter:image", content: "https://akashportfolio-7.vercel.app/og-image.png" },
      { name: "twitter:image:alt", content: "Akash I - AI & Machine Learning Portfolio Preview" },
    ],
    links: [
      {
        rel: "icon",
        href: "/favicon.ico",
      },
      {
        rel: "canonical",
        href: "https://akashportfolio-7.vercel.app/",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Akash I",
          alternateName: "Akash",
          url: "https://akashportfolio-7.vercel.app/",
          image: "https://akashportfolio-7.vercel.app/og-image.png",
          jobTitle: "AI & ML Student & Developer",
          description:
            "B.Tech Artificial Intelligence and Machine Learning undergraduate at Panimalar Engineering College building practical machine learning, computer vision, data analytics, and web applications.",
          alumniOf: {
            "@type": "EducationalOrganization",
            name: "Panimalar Engineering College",
          },
          knowsAbout: [
            "Artificial Intelligence",
            "Machine Learning",
            "Deep Learning",
            "Computer Vision",
            "Data Analytics",
            "Python",
            "Power BI",
            "SQL",
            "Full Stack Development",
          ],
          sameAs: [
            "https://github.com/iakash2701",
            "https://www.linkedin.com/in/iakash2701/",
            "https://instagram.com/theiakash",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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
