import type { Metadata } from "next";
import type { ReactNode } from "react";

const path = "/statybos-darbu-zurnalo-pildymas";
const title = "Elektroninio statybos darbų žurnalo (EDŽ) pildymas";
const description =
  "MB „Arvigita“ padeda rangovams ir statybos darbų vadovams pildyti elektroninį statybos darbų žurnalą, suvesti atliktų darbų kiekius ir pridėti dokumentus.";

const socialMetadata = {
  title: `${title} | MB „Arvigita“`,
  description,
  images: [{ url: "/arvigita-logo.png", alt: "MB „Arvigita“" }],
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    ...socialMetadata,
    type: "website",
    locale: "lt_LT",
    siteName: "MB „Arvigita“",
    url: path,
  },
  twitter: { ...socialMetadata, card: "summary_large_image" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
