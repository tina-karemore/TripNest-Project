const fs = require("fs");
const path = require("path");

/**
 * Recursively loads all markdown documents
 * from the given directory.
 *
 * @param {string} docsPath
 * @returns {Array<Object>}
 */
function loadDocuments(docsPath) {

    const documents = [];

    function traverse(currentPath) {

        const files = fs.readdirSync(currentPath);

        files.forEach(file => {

            const filePath = path.join(currentPath, file);

            const stat = fs.statSync(filePath);

            // If it is a folder, explore it
            if (stat.isDirectory()) {
                traverse(filePath);
            }

            // If it is a markdown file
            else if (file.endsWith(".md")) {

                const content = fs.readFileSync(filePath, "utf-8");

                documents.push({
                    filename: file,
                    path: filePath,
                    content
                });
            }

        });

    }

    traverse(docsPath);

    return documents;
}

module.exports = loadDocuments;