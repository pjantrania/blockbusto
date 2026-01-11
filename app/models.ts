export interface SearchResult {
    original_title: string
    id: number
    poster_path: string
    release_date: string
}

export interface SearchResults {
    results: SearchResult[]
}

export interface DbMovie {
    id: number | undefined
    tmdb_id: number
}

export interface TmdbError {
    success: boolean
    status_code: number
    message: string
}

export interface TmdbGenre {
    id: number
    name: string
}

export interface TmdbMovie {
    id: number
    title: string
    genres: TmdbGenre[]
    poster_path: string
    release_date: string
    runtime: number
}
