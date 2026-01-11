import { NextRequest } from "next/server";
import { SearchResults } from "@/models";

export async function GET(
    req: NextRequest,
) {
    const query = req.nextUrl.searchParams.get("query");
    const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${query}`,
        {
            headers: {
                "Authorization": process.env.TMDB_TOKEN!,
            },
        }
    );
    const results: SearchResults = await response.json();
    if (!response.ok) {
        return Response.json({});
    }
    return Response.json(results);
}
