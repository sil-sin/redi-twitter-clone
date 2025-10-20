// API route for external tweets (from DummyJSON)
export async function GET() {
  try {
    // Fetch tweets from external API
    const res = await fetch('https://dummyjson.com/posts');

    if (!res.ok) {
      throw new Error('Failed to fetch external tweets');
    }

    const data = await res.json();

    // Return the posts from external API
    return new Response(JSON.stringify(data.posts), { status: 200 });
  } catch (error) {
    console.error('Error fetching external tweets:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch tweets' }), {
      status: 500,
    });
  }
}

// Handle external tweet interactions (for demo purposes)
export async function POST(request) {
  try {
    const { tweetId, action } = await request.json();

    // For external tweets, we can't really update the source
    // So we'll just return a success response for demo
    return new Response(
      JSON.stringify({
        message: `${action} registered for tweet ${tweetId}`,
        success: true,
      }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Invalid request' }), {
      status: 400,
    });
  }
}
