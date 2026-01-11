import MovieSearch from './search/MovieSearch'

interface TmdbGenre {
  id: number
  name: string
}

interface TmdbMovie {
  id: number
  title: string
  genres: TmdbGenre[]
  poster_path: string
  release_date: string
  runtime: number
}


export default async function Movie({
    searchParams
}: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  let queryFromParams = (await searchParams).query;
  if (Array.isArray(queryFromParams)) {
    queryFromParams = queryFromParams?.join(",");
  }
  return (
        <div className="w-3/4 pt-10 flex flex-col">
          <h1 className="pb-5">Movie</h1>
          <div className="flex flex-row">
            <MovieSearch initialQuery={queryFromParams} />
          </div>
        </div>
  );
}
