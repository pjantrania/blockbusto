'use client';
import Form from 'next/form';
import { useState } from 'react';

function addMovie(tmdb_id: number): Promise<any> {
    return fetch('/api/movie', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ "tmdb_id": tmdb_id }),
    }).then(response =>
        response.json()
    );
}

function setWatched(tmdb_id: number): Promise<any> {
    return fetch(
        `/api/movie/db/${tmdb_id}`,
        { method: 'PUT' }
    ).then(
        response => response.json()
    )
}

export function WillWatchMovie({ tmdb_id, in_db }: { tmdb_id: string, in_db: boolean }) {
    const [submitted, setSubmitted] = useState(false);
    const handleSubmit = (_evt: any) => {
        addMovie(parseInt(tmdb_id)).then(response =>
            response.json()
        ).then(json => {
            console.log(json);
            setSubmitted(!submitted);
        });
    }

    return (
        <Form action={handleSubmit}>
            <div className="flex flex-row">
                <button className="btn w-30 mt-5" disabled={submitted || in_db}>Will watch</button>
                {
                    submitted ? (
                        <p>Movie has been submitted!</p>
                    ) : (<p></p>)
                }
            </div>
        </Form>
    )
}

export function WatchedMovie({ tmdb_id, in_db }: { tmdb_id: string, in_db: boolean }) {
    const [submitted, setSubmitted] = useState(false);
    const handleSubmit = (_evt: any) => {
        let start = Promise.resolve();
        if (!in_db) {
            start = addMovie(parseInt(tmdb_id)).then(json => { console.log(json); })
        }

        start.then(_x =>
            setWatched(parseInt(tmdb_id)).then(json => {
                console.log(json);
                setSubmitted(!submitted);
            })
        );
    };
    return (
        <Form action={handleSubmit}>
            <div className="flex flex-row">
                <button className="btn w-30 mt-5" disabled={submitted}>Watched</button>
                {
                    submitted ? (
                        <p>Movie has been logged as watched!</p>
                    ) : (<p></p>)
                }
            </div>
        </Form>
    )
}
