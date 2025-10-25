document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.querySelector('.menu-button');
    const mobileNav = document.querySelector('.mobile-nav');
    const closeButton = document.querySelector('.close-button');
    const contentWrapper = document.querySelector('.content-wrapper');
    let isMenuOpen = false;

    const toggleMenu = () => {
        isMenuOpen = !isMenuOpen;
        mobileNav.classList.toggle('show', isMenuOpen);
        if (isMenuOpen) {
            const overlay = document.createElement('div');
            overlay.classList.add('overlay');
            contentWrapper.appendChild(overlay);
            overlay.addEventListener('click', toggleMenu);
        } else {
            const overlay = contentWrapper.querySelector('.overlay');
            if (overlay) {
                contentWrapper.removeChild(overlay);
            }
        }
    };

    if (menuButton) {
        menuButton.addEventListener('click', toggleMenu);
    }

    if (closeButton) {
        closeButton.addEventListener('click', toggleMenu);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const titleCheck = document.querySelector('.title-check');
    const rowChecks = document.querySelectorAll('.row .title-check');

    // Function to toggle a single row
    const toggleRow = (rowCheck) => {
        const row = rowCheck.closest('.row');
        row.classList.toggle('row-selected');
        if (row.classList.contains('row-selected')) {
            rowCheck.textContent = 'check_box';
            rowCheck.classList.add('checked');
        } else {
            rowCheck.textContent = 'check_box_outline_blank';
            rowCheck.classList.remove('checked');
        }
    };

    // Event listener for each row checkbox
    rowChecks.forEach(rowCheck => {
        rowCheck.addEventListener('click', (event) => {
            event.stopPropagation(); // Prevent row click event from firing
            toggleRow(rowCheck);

            // Update the title checkbox state
            const allSelected = [...rowChecks].every(check => check.textContent === 'check_box');
            if (allSelected) {
                titleCheck.textContent = 'check_box';
                titleCheck.classList.add('checked');
            } else {
                titleCheck.textContent = 'check_box_outline_blank';
                titleCheck.classList.remove('checked');
            }
        });
    });

    // Event listener for the title checkbox
    titleCheck.addEventListener('click', () => {
        const isChecked = titleCheck.textContent === 'check_box_outline_blank';
        if (isChecked) {
            titleCheck.textContent = 'check_box';
            titleCheck.classList.add('checked');
        } else {
            titleCheck.textContent = 'check_box_outline_blank';
            titleCheck.classList.remove('checked');
        }

        rowChecks.forEach(rowCheck => {
            const row = rowCheck.closest('.row');
            if (isChecked) {
                row.classList.add('row-selected');
                rowCheck.textContent = 'check_box';
                rowCheck.classList.add('checked');
            } else {
                row.classList.remove('row-selected');
                rowCheck.textContent = 'check_box_outline_blank';
                rowCheck.classList.remove('checked');
            }
        });
    });
});