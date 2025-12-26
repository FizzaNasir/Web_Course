function getCachedNotes() {
    const cache = localStorage.getItem("notesCache");
    return cache ? JSON.parse(cache) : null;
}

function saveCachedNotes(data, lastModified, expires) {
    localStorage.setItem(
        "notesCache",
        JSON.stringify({
            data,
            lastModified,
            expires
        })
    );
}
