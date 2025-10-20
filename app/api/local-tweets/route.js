import { getTweets, updateTweetReaction } from '@/lib/data';

// API route for local tweets (our internal data)
export async function GET() {
  const tweets = getTweets();
  return new Response(JSON.stringify(tweets), { status: 200 });
}

// Handle like/dislike actions for local tweets
export async function POST(request) {
  try {
    const { tweetId, action } = await request.json();

    // Use shared logic to update tweet
    const updatedTweet = updateTweetReaction(tweetId, action);

    if (!updatedTweet) {
      return new Response(JSON.stringify({ error: 'Tweet not found' }), {
        status: 404,
      });
    }

    // Return updated tweet
    return new Response(JSON.stringify(updatedTweet), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Invalid request' }), {
      status: 400,
    });
  }
}
