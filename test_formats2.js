import fs from 'fs';
import youtubedl from 'yt-dlp-exec';

const url = 'https://youtu.be/5uPJd5NHSEk?si=302jl5UXcDBUHTou';

youtubedl(url, {
    dumpJson: true,
    noWarnings: true,
    noCheckCertificates: true,
    preferFreeFormats: true,
    extractorArgs: 'youtube:player-client=android'
}).then(output => {
    fs.writeFileSync('formats_utf8.txt', JSON.stringify(output.formats, null, 2), 'utf8');
}).catch(err => console.error(err.message));
