import { TmdbMovie } from '@/app/models';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {WillWatchMovie, WatchedMovie } from './SubmitMovie';
import { prisma } from '@/lib/prisma';

function serializeGenres(movie: TmdbMovie): string {
    return movie.genres.map(g => g.name).join(", ");
}

function serializeRuntime(movie: TmdbMovie): string {
    return `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`;
}

export default async function Movie({ params }: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;
    const movieData = await fetch(`${process.env.APP_URL}/api/movie/tmdb/${id}`,
        {
            cache: 'no-store',
        });
    const movie: TmdbMovie = await movieData.json();

    if (!movieData.ok) {
        notFound();
    }

    const dbMovieResponse = await fetch(`${process.env.APP_URL}/api/movie/db/${id}`,
        { cache: 'no-store', }
    );

    return (
        <div className="w-3/4 pt-10 flex flex-col">
            <h1 className="pb-5">Movie</h1>
            <div className="flex flex-row">
                <Image
                    className="pr-10"
                    src={`https://www.themoviedb.org/t/p/w1280/${movie.poster_path}`}
                    alt="Poster"
                    width={300}
                    height={450}
                />
                <div className="flex flex-col">
                    <p className="font-semibold text-xl">{movie.title}</p>
                    <p>{serializeGenres(movie)}</p>
                    <p>{serializeRuntime(movie)}</p>
                </div>
            </div>
          <WillWatchMovie tmdb_id={id} in_db={dbMovieResponse.status !== 404} />
          <WatchedMovie tmdb_id={id} in_db={dbMovieResponse.status !== 404} />
        </div>
    );
}
