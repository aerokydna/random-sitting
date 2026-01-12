document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const nameInput = document.getElementById('name-input');
    const addNameBtn = document.getElementById('add-name-btn');
    const nameList = document.getElementById('name-list');
    const tableTypeSelect = document.getElementById('table-type');
    const assignButton = document.getElementById('assign');
    const seatingChart = document.getElementById('seating-chart');

    // State
    let names = ['김동하'];

    const tableTypes = [
        { id: '4_rect', name: '4인용 사각 식탁', seats: 4, shape: 'grid', layout: { rows: 2, cols: 2 } },
        { id: '6_rect', name: '6인용 사각 식탁', seats: 6, shape: 'grid', layout: { rows: 2, cols: 3 } },
        { id: '8_rect', name: '8인용 사각 식탁', seats: 8, shape: 'grid', layout: { rows: 2, cols: 4 } },
        { id: '4_circ', name: '4인용 원형 식탁', seats: 4, shape: 'circle' },
        { id: '5_circ', name: '5인용 원형 식탁', seats: 5, shape: 'circle' },
        { id: '6_circ', name: '6인용 원형 식탁', seats: 6, shape: 'circle' },
        { id: '7_circ', name: '7인용 원형 식탁', seats: 7, shape: 'circle' },
        { id: '8_circ', name: '8인용 원형 식탁', seats: 8, shape: 'circle' },
    ];

    // Functions
    function renderNameList() {
        nameList.innerHTML = '';
        names.forEach((name, index) => {
            const tag = document.createElement('div');
            tag.className = 'name-tag';
            tag.textContent = name;

            const removeBtn = document.createElement('button');
            removeBtn.className = 'remove-tag-btn';
            removeBtn.innerHTML = '&times;';
            removeBtn.dataset.index = index;
            tag.appendChild(removeBtn);

            nameList.appendChild(tag);
        });
    }

    function addName() {
        const name = nameInput.value.trim();
        if (name) {
            names.push(name);
            nameInput.value = '';
            renderNameList();
        }
        nameInput.focus();
    }

    // Event Listeners
    addNameBtn.addEventListener('click', addName);
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault(); // prevent form submission
            addName();
        }
    });

    nameList.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-tag-btn')) {
            const index = parseInt(e.target.dataset.index, 10);
            names.splice(index, 1);
            renderNameList();
        }
    });

    // Populate table type dropdown
    tableTypes.forEach(table => {
        const option = document.createElement('option');
        option.value = table.id;
        option.textContent = table.name;
        tableTypeSelect.appendChild(option);
    });

    assignButton.addEventListener('click', () => {
        const selectedTableId = tableTypeSelect.value;
        const selectedTable = tableTypes.find(t => t.id === selectedTableId);

        if (names.length === 0) {
            alert('오류: 이름을 입력해주세요.');
            return;
        }

        if (!selectedTable) {
            alert('오류: 유효한 식탁 종류를 선택해주세요.');
            return;
        }

        const shuffledNames = shuffleArray([...names]);
        const seatsPerTable = selectedTable.seats;
        const numTables = Math.ceil(shuffledNames.length / seatsPerTable);

        const baseSize = Math.floor(shuffledNames.length / numTables);
        const remainder = shuffledNames.length % numTables;

        seatingChart.innerHTML = '';
        seatingChart.style = '';

        let currentIndex = 0;
        for (let i = 0; i < numTables; i++) {
            const currentGroupSize = baseSize + (i < remainder ? 1 : 0);
            if (currentGroupSize === 0) continue;

            const groupWrapper = document.createElement('div');
            groupWrapper.className = 'table-group';

            const groupTitle = document.createElement('h2');
            groupTitle.className = 'group-title';
            groupTitle.textContent = `그룹 ${i + 1}`;
            groupWrapper.appendChild(groupTitle);

            const chartContainer = document.createElement('div');
            
            const namesForTable = shuffledNames.slice(currentIndex, currentIndex + currentGroupSize);
            currentIndex += currentGroupSize;

            if (selectedTable.shape === 'grid') {
                chartContainer.className = 'seating-chart grid-layout';
                renderGridLayout(chartContainer, namesForTable, selectedTable.layout.rows, selectedTable.layout.cols);
            } else if (selectedTable.shape === 'circle') {
                chartContainer.className = 'seating-chart circle-layout';
                renderCircleLayout(chartContainer, namesForTable, currentGroupSize);
            }
            groupWrapper.appendChild(chartContainer);
            seatingChart.appendChild(groupWrapper);
        }
    });

    function renderGridLayout(container, names, rows, cols) {
        container.style.setProperty('--cols', cols);
        const totalSeats = rows * cols;

        for (let i = 0; i < totalSeats; i++) {
            const seat = createSeatElement(names[i]);
            seat.style.transitionDelay = `${i * 35}ms`;
            container.appendChild(seat);
            requestAnimationFrame(() => {
                seat.classList.add('visible');
            });
        }
    }

    function renderCircleLayout(container, names, totalSeats) {
        container.style.setProperty('--total-seats', totalSeats);

        for (let i = 0; i < totalSeats; i++) {
            const seat = createSeatElement(names[i]);
            seat.style.setProperty('--seat-index', i);
            seat.style.transitionDelay = `${i * 35}ms`;
            container.appendChild(seat);
            requestAnimationFrame(() => {
                seat.classList.add('visible');
            });
        }
    }

    function createSeatElement(name) {
        const seat = document.createElement('div');
        seat.classList.add('seat');
        if (name) {
            seat.textContent = name;
        } else {
            seat.textContent = '비어있음';
            seat.classList.add('unassigned');
        }
        return seat;
    }

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // Initial Render
    renderNameList();
});