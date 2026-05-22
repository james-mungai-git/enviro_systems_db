function openDoc(url, title) {
            const modal = document.getElementById('doc-modal');
            const frame = document.getElementById('doc-frame');
            const modalTitle = document.getElementById('doc-modal-title');
            frame.src = url;
            modalTitle.textContent = title;
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        }

        function closeDoc() {
            const modal = document.getElementById('doc-modal');
            const frame = document.getElementById('doc-frame');
            modal.classList.remove('open');
            frame.src = '';
            document.body.style.overflow = '';
        }

        document.getElementById('doc-modal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeDoc();
            }
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeDoc();
            }
        });