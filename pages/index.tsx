import Head from 'next/head'
import { GiveawayVerification } from '../src/components/GiveawayVerification'

export default function Home() {
  return (
    <>
      <Head>
        <title>Giveaway Verification Page - GatorEx</title>
        <meta name="description" content="Complete your verification to enter the GatorEx iPhone 14 Launch Giveaway" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="GatorEx iPhone 14 Launch Giveaway" />
        <meta property="og:description" content="Complete verification to enter our iPhone 14 giveaway" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="GatorEx iPhone 14 Launch Giveaway" />
        <meta name="twitter:description" content="Complete verification to enter our iPhone 14 giveaway" />
      </Head>
      <div className="min-h-screen">
        <GiveawayVerification />
      </div>
    </>
  )
}