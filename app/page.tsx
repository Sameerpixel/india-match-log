import Link from "next/link";
import { matches } from "./data/match";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-10">
        India Match Log
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {matches.map((match) => (
          <Link key={match.id} href={`/match/${match.id}`}>
            <div className="bg-gray-900 rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition duration-300">
              
              {/* Grey placeholder instead of image */}
              <div className="bg-gray-700 h-48 w-full"></div>

              <div className="p-5">
                <h2 className="text-lg font-semibold">
                  {match.title}
                </h2>
                <p className="text-gray-400 text-sm mt-1">
                  {match.date}
                </p>
                <p className="text-gray-500 text-sm">
                  {match.tournament}
                </p>
                <p className="text-green-400 mt-3">
                  {match.result}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}