// // Helper: fetch all notes and render
// window.renderNotesList = async function () {
//     const container = document.getElementById('notes-list');
//     container.innerHTML = '<p>Loading...</p>';

//     try {
//         const res = await fetch('/api/notes');
//         const notes = await res.json();

//         if (!notes.length) {
//             container.innerHTML = '<p>No notes yet — create one.</p>';
//             return;
//         }

//         container.innerHTML = '';

//         notes
//             .slice()
//             .reverse()
//             .forEach(n => {
//                 const el = document.createElement('div');
//                 el.className = 'note-card';
//                 el.innerHTML = `
//                     <div class="note-title">
//                         <a href="/show.html?id=${n.id}">
//                             ${escapeHtml(n.title)}
//                         </a>
//                     </div>
//                     <div class="note-content">
//                         ${escapeHtml(n.content || '').slice(0, 200)}
//                     </div>
//                 `;
//                 container.appendChild(el);
//             });

//     } catch (e) {
//         container.innerHTML = `<p>Error loading notes.</p>`;
//         console.error("Render notes failed:", e);
//     }
// };
