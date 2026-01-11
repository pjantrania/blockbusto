import { SearchResult, SearchResults } from "@/app/models";
import Image from 'next/image';
import Link from 'next/link';

export default function SearchResultBox({ results }: { results: SearchResults }) {
    if (results.results.length == 0)
        return (<div></div>)
    return (
        <div className="my-5 flex flex-wrap overflow-y-auto overscroll-contain">
            {results.results.map(result =>
                <SearchResultCard key={result.id} result={result} />)}
        </div>
    )
}

function SearchResultCard({ result }: { result: SearchResult }) {
    return (
        <div className="w-1/8">
          <Link href={`/movie/${result.id}`}>
                <Image
                  src={result.poster_path ? `https://www.themoviedb.org/t/p/w300${result.poster_path}` : 'https://dummyimage.com/200x300/000/fff'}
                    width={200}
                    height={300}
                    alt={result.original_title}
                />
                <p>{result.original_title}</p>
            </Link>
        </div>
    )
}
