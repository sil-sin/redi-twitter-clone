import Link from 'next/link';

export default function ApiDemoPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">🔗 API Routes Demo</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Local Tweets API */}
        <div className="border rounded-lg p-6 bg-blue-50">
          <h2 className="text-xl font-semibold mb-4 text-blue-800">
            📂 Local Tweets API
          </h2>
          <p className="text-gray-700 mb-4">
            Uses internal data with full CRUD operations
          </p>

          <div className="space-y-2 text-sm">
            <div>
              <strong>Endpoint:</strong> <code>/api/local-tweets</code>
            </div>
            <div>
              <strong>Data Source:</strong> Internal memory/database
            </div>
            <div>
              <strong>Features:</strong> ✅ Read ✅ Write ✅ Update reactions
            </div>
          </div>

          <Link
            href="/timeline"
            className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            View Local Tweets →
          </Link>
        </div>

        {/* External Tweets API */}
        <div className="border rounded-lg p-6 bg-green-50">
          <h2 className="text-xl font-semibold mb-4 text-green-800">
            🌐 External Tweets API
          </h2>
          <p className="text-gray-700 mb-4">
            Fetches from DummyJSON with simulated reactions
          </p>

          <div className="space-y-2 text-sm">
            <div>
              <strong>Endpoint:</strong> <code>/api/tweets</code>
            </div>
            <div>
              <strong>Data Source:</strong> DummyJSON API
            </div>
            <div>
              <strong>Features:</strong> ✅ Read ⚠️ Simulated reactions
            </div>
          </div>

          <Link
            href="/"
            className="inline-block mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            View External Tweets →
          </Link>
        </div>
      </div>

      {/* API Test Section */}
      <div className="mt-8 p-6 border rounded-lg bg-gray-50">
        <h3 className="text-lg font-semibold mb-4">🧪 Test API Endpoints</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-blue-800">Local Tweets</h4>
            <code className="block bg-white p-2 rounded mt-1">
              GET /api/local-tweets
            </code>
            <code className="block bg-white p-2 rounded mt-1">
              POST /api/local-tweets
              <br />
              {"{ tweetId: 1, action: 'like' }"}
            </code>
          </div>

          <div>
            <h4 className="font-semibold text-green-800">External Tweets</h4>
            <code className="block bg-white p-2 rounded mt-1">
              GET /api/tweets
            </code>
            <code className="block bg-white p-2 rounded mt-1">
              POST /api/tweets
              <br />
              {"{ tweetId: 1, action: 'like' }"}
            </code>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link href="/" className="text-blue-600 underline">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
