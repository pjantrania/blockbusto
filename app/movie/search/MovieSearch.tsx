'use client';

import { useEffect, useState } from 'react';
import { SearchResults } from '../../models';
import SearchResultBox from './SearchResultBox';

export default function MovieSearch({
  initialQuery
}: { initialQuery: string | undefined }) {

    const [searchResults, setSearchResults] =
        useState<SearchResults>({ results: [] });
    const [searchQuery, setSearchQuery] = useState(initialQuery || "");
    const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedQuery(searchQuery);
        }, 500);

        return () => {
            clearTimeout(handler);
        };
    }, [searchQuery]);

    useEffect(() => {
        if (debouncedQuery && debouncedQuery.length > 0)
            fetch(
                `/api/movie/tmdb/search?query=${debouncedQuery}`,
            ).then(
                result => result.json()
            ).then(
                json => setSearchResults(json)
            );
    }, [debouncedQuery]);

    return (
        <div>
            <input
                type="search"
                className="input"
                placeholder="Find a film"
                list="movies"
                onChange={(e) => setSearchQuery(e.target.value)}
            />
            <SearchResultBox results={searchResults} />
        </div>
    );
}
