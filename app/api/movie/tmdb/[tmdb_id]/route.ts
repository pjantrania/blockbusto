import { TmdbError, TmdbMovie } from '@/app/models';
import { NextResponse, type NextRequest } from 'next/server';

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ tmdb_id: string }> }
) {
    const { tmdb_id } = await params;
    const movieData = await fetch('https://api.themoviedb.org/3/movie/' + tmdb_id,
        {
            headers: {
                "Authorization": process.env.TMDB_TOKEN!,
            },
            cache: 'no-store',
        });
    const movie: (TmdbMovie | TmdbError) = await movieData.json();
    if ('success' in movie) {
        return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return Response.json(movie);
}
