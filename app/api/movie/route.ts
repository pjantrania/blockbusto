import { prisma } from '@/lib/prisma';
import { Prisma } from '@/prisma/generated/prisma/client';

export async function POST(
    req: Request,
) {
    const { tmdb_id }: { tmdb_id: string } = await req.json();
    const data: Prisma.MovieCreateInput = { tmdb_id: parseInt(tmdb_id) };

    const createMovie = await prisma.movie.create({
        data: data,
    });
    return Response.json(createMovie);
}

export async function GET(_req: Request,) {
    const movies = await prisma.movie.findMany();
    return Response.json(movies);
}
