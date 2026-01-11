import { NextResponse } from 'next/server';
import { PNG } from 'pngjs';
import {Readable} from 'stream';

export default async function GET() {
    const emptyImage = new PNG({ width: 200, height: 300 });
    for (let y = 0; y < emptyImage.height; y++) {
        for (let x = 0; x < emptyImage.width; x++) {
            const idx = (emptyImage.width * y + x) << 2;
            let col =
                (x < emptyImage.width >> 1) !== (y < emptyImage.height >> 1) ?
                    0xe5 :
                    0xff;

            emptyImage.data[idx] = col;
            emptyImage.data[idx + 1] = col;
            emptyImage.data[idx + 2] = col;
            emptyImage.data[idx + 3] = 0xff;
        }
    }
}
