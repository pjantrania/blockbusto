import { prisma } from '@/lib/prisma';

import { NextResponse, type NextRequest } from 'next/server';

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const movie = await prisma.movie.findFirst({
        where: {
            tmdb_id: parseInt(id),
        }
    });

    if (movie)
        return Response.json(movie);
    else
        return NextResponse.json({ error: "not found" }, { status: 404 });
}

export async function PUT(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const {id} = await params;
  const watchedMovie = await prisma.movie.update({
    where: {
      tmdb_id: parseInt(id),
    },
    data: {
      watchedAt: new Date(),
    }
  })

  return Response.json(watchedMovie);
}
