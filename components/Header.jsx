import Link from 'next/link';

export default async function Header() {
  return (
    <nav className="container px-4 py-2 flex justify-between items-center min-w-full shadow">
      <ul className="flex justify-start space-x-4 w-full">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/timeline">Timeline</Link>
        </li>
        <li>
          <Link href="/profile">Profile</Link>
        </li>
        <li className="font-bold ml-auto">
          <Link href="/api-demo">API Demo</Link>
        </li>
      </ul>
    </nav>
  );
}
