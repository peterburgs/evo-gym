/* eslint-disable react/no-unknown-property */
import NextDocument, { Head, Html, Main, NextScript } from "next/document";

export default class Document extends NextDocument {
  GOOGLE_TAG_MANAGER_ID = process.env.GOOGLE_TAG_MANAGER_ID;
  render() {
    return (
      <Html lang="en">
        <Head>
          <link rel="icon" type="image/ico" href="/favicon.ico" />
          <link
            rel="icon"
            type="image/png"
            sizes="192x192"
            href="/icons/192x192.png"
          />
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/apple-touch-icon.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="32x32"
            href="/favicon-32x32.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="16x16"
            href="/favicon-16x16.png"
          />
          <meta name="apple-mobile-web-app-title" content="Evo Gym" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta
            name="apple-mobile-web-app-status-bar-style"
            content="default"
          />
          <meta name="referrer" content="no-referrer" />
          <meta name="application-name" content="EvoGym" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta
            name="apple-mobile-web-app-status-bar-style"
            content="default"
          />
          <meta name="apple-mobile-web-app-title" content="EvoGym" />
          <meta name="description" content="Evolutionary fitness" />
          <meta name="format-detection" content="telephone=no" />
          <meta name="mobile-web-app-capable" content="yes" />
          <link
            rel="manifest"
            href="/site.webmanifest"
            crossOrigin="use-credentials"
          />
          <meta name="msapplication-TileColor" content="#da532c"></meta>
          <meta property="og:type" content="website" />
          <meta property="og:title" content="EvoGym - Your next gymnasium" />
          <meta property="og:description" content="Evolutionary fitness" />
          <meta
            property="og:image"
            content="https://katis-learn-dev.s3.ap-east-1.amazonaws.com/uploads/katis-logo.png"
          />

          <meta property="og:image:alt" content="EvoGym Logo" />
          <meta property="og:site_name" content="EvoGym" />
          <meta property="og:url" content="https://evogym.io" />
          <meta property="fb:app_id" content="882456609855039" />
          <meta name="twitter:card" content="EvoGym" />
          <meta name="twitter:site" content="@site" />
          <meta name="twitter:creator" content="@handle" />
          <meta name="google" content="all" />
          <meta name="robots" content="all" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
