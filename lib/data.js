// Shared data access logic - can be used by both API routes and server components

// Simple in-memory storage for demo (in real apps, use a database)
let tweets = [
  {
    id: 1,
    user: 'JohnDoe',
    content: 'Hello Next.js!',
    timestamp: '2m ago',
    reactions: { likes: 5, dislikes: 1 },
  },
  {
    id: 2,
    user: 'JaneDoe',
    content: 'Loving React & Next.js!',
    timestamp: '10m ago',
    reactions: { likes: 12, dislikes: 0 },
  },
];

// Get all tweets - can be called from server components or API routes
export function getTweets() {
  return tweets;
}

// Get single tweet by ID
export function getTweetById(id) {
  return tweets.find((tweet) => tweet.id === parseInt(id));
}

// Update tweet reactions
export function updateTweetReaction(tweetId, action) {
  const tweetIndex = tweets.findIndex((tweet) => tweet.id === tweetId);

  if (tweetIndex === -1) {
    return null; // Tweet not found
  }

  if (action === 'like') {
    tweets[tweetIndex].reactions.likes += 1;
  } else if (action === 'dislike') {
    tweets[tweetIndex].reactions.dislikes += 1;
  }

  return tweets[tweetIndex];
}
