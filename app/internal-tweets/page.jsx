import Link from 'next/link';
import { getTweets } from '@/lib/data';

// Server component that uses internal data directly (no API call needed)
export default async function InternalTweetsPage() {
  // Direct access to data layer - faster than API call
  const tweets = getTweets();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        📝 Internal Tweets (Server Component)
      </h1>

      <div className="space-y-4">
        {tweets.map((tweet) => (
          <div key={tweet.id} className="border p-4 rounded">
            <p>
              <strong>{tweet.user}</strong>: {tweet.content}
            </p>
            <p className="text-sm text-gray-600">{tweet.timestamp}</p>
            <p className="mt-2">
              👍 {tweet.reactions.likes} | 👎 {tweet.reactions.dislikes}
            </p>
          </div>
        ))}
      </div>

      <Link href="/" className="inline-block mt-6 text-blue-600 underline">
        ← Back to Home
      </Link>
    </div>
  );
}
