import youtubedl from 'yt-dlp-exec';

const url = 'https://youtu.be/5uPJd5NHSEk?si=302jl5UXcDBUHTou';

youtubedl(url, {
    dumpJson: true,
    noWarnings: true,
    noCheckCertificates: true,
    preferFreeFormats: true,
    extractorArgs: 'youtube:player-client=android'
}).then(output => console.log(output.title)).catch(err => console.error(err.message));
