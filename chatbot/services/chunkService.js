function chunkDocuments(documents, chunkSize = 500, overlap = 100) {

    const chunks = [];

    documents.forEach((doc) => {

        const text = doc.content;
        const fileName = doc.filename.replace(".md", "");

        let start = 0;
        let chunkNumber = 1;

        while (start < text.length) {

            const end = start + chunkSize;

            const chunk = text.slice(start, end);

            chunks.push({
                id: `${fileName}_${chunkNumber}`,
                source: doc.filename,
                text: chunk
            });

            start += (chunkSize - overlap);

            chunkNumber++;
        }

    });

    return chunks;
}

module.exports = chunkDocuments;