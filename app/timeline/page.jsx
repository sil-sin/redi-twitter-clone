'use client';
import { useEffect, useState } from 'react';

export default function Home() {
  const [tweets, setTweets] = useState([]);

  useEffect(() => {
    async function fetchTweets() {
      // Fetch from our local tweets API
      const res = await fetch('/api/local-tweets');
      const data = await res.json();
      setTweets(data);
    }
    fetchTweets();
  }, []);

  // Function to handle like/dislike from home page
  const handleReaction = async (tweetId, action) => {
    try {
      const response = await fetch('/api/local-tweets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tweetId, action }),
      });

      if (response.ok) {
        const updatedTweet = await response.json();
        // Update the specific tweet in our local state
        setTweets((prev) =>
          prev.map((tweet) =>
            tweet.id === tweetId
              ? { ...tweet, reactions: updatedTweet.reactions }
              : tweet
          )
        );
      }
    } catch (error) {
      console.error('Error updating reaction:', error);
    }
  };

  return (
    <div>
      <h1>Latest Tweets</h1>
      {tweets.map((tweet) => (
        <div
          key={tweet.id}
          style={{ border: '1px solid #ddd', padding: '15px', margin: '10px' }}
        >
          <p>
            <strong>{tweet.user}</strong>: {tweet.content}
          </p>
          <small>{tweet.timestamp}</small>

          {/* Interactive like/dislike buttons */}
          <div style={{ marginTop: '10px' }}>
            <button
              onClick={() => handleReaction(tweet.id, 'like')}
              style={{
                marginRight: '10px',
                padding: '5px 10px',
                cursor: 'pointer',
              }}
            >
              👍 {tweet.reactions.likes}
            </button>

            <button
              onClick={() => handleReaction(tweet.id, 'dislike')}
              style={{
                padding: '5px 10px',
                cursor: 'pointer',
              }}
            >
              👎 {tweet.reactions.dislikes}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
