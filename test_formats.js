import youtubedl from 'yt-dlp-exec';

const url = 'https://youtu.be/5uPJd5NHSEk?si=302jl5UXcDBUHTou';

youtubedl(url, {
    dumpJson: true,
    noWarnings: true,
    noCheckCertificates: true,
    preferFreeFormats: true,
    extractorArgs: 'youtube:player-client=android'
}).then(output => {
    const formats = output.formats || [];
    formats.forEach(f => {
        console.log(`ID: ${f.format_id}, Ext: ${f.ext}, VCodec: ${f.vcodec}, ACodec: ${f.acodec}, Note: ${f.format_note}`);
    });
}).catch(err => console.error(err.message));
