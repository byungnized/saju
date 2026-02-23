document.addEventListener('DOMContentLoaded', () => {
    const nodesContainer = document.getElementById('nodes-container');
    const svg = document.getElementById('lines-svg');
    const outerRingContainer = document.getElementById('outer-ring-container');

    const nodes = [/* ... same node data as before ... */
        /*0*/ { id: 'c2', number: 2, size: 60, x: 15, y: 50, color: '#C972FF' },
        /*1*/ { id: 'c8', number: 8, size: 45, x: 21, y: 50, color: '#6A82FF' },
        /*2*/ { id: 'c6', number: 6, size: 35, x: 26, y: 50, color: '#72D8FF' },
        /*3*/ { id: 'c10', number: 10, size: 40, x: 35, y: 50, color: '#A2E39B' },
        /*4*/ { id: 'center22', number: 22, size: 70, x: 50, y: 50, color: '#FBEB99' },
        /*5*/ { id: 'c3', number: 3, size: 30, x: 58, y: 50, color: 'white' },
        /*6*/ { id: 'c8_2', number: 8, size: 30, x: 64, y: 50, color: 'white' },
        /*7*/ { id: 'c11', number: 11, size: 50, x: 72, y: 50, color: '#F0B27A' },
        /*8*/ { id: 'c18', number: 18, size: 60, x: 80, y: 50, color: 'white' },
        /*9*/ { id: 'c7', number: 7, size: 70, x: 90, y: 45, color: '#E74C3C' },
        /*10*/ { id: 't4', number: 4, size: 60, x: 18, y: 18, color: 'white' },
        /*11*/ { id: 't12', number: 12, size: 40, x: 25, y: 25, color: 'white' },
        /*12*/ { id: 't8', number: 8, size: 30, x: 32, y: 30, color: 'white' },
        /*13*/ { id: 't2', number: 2, size: 70, x: 50, y: 8, color: '#C972FF' },
        /*14*/ { id: 't8_2', number: 8, size: 45, x: 50, y: 18, color: '#6A82FF' },
        /*15*/ { id: 't6', number: 6, size: 35, x: 50, y: 25, color: '#72D8FF' },
        /*16*/ { id: 't10', number: 10, size: 40, x: 50, y: 35, color: '#A2E39B' },
        /*17*/ { id: 't9', number: 9, size: 60, x: 82, y: 18, color: 'white' },
        /*18*/ { id: 't13', number: 13, size: 40, x: 75, y: 25, color: 'white' },
        /*19*/ { id: 't4_2', number: 4, size: 30, x: 68, y: 30, color: 'white' },
        /*20*/ { id: 'b13', number: 13, size: 60, x: 18, y: 82, color: 'white' },
        /*21*/ { id: 'b21', number: 21, size: 40, x: 25, y: 75, color: 'white' },
        /*22*/ { id: 'b8', number: 8, size: 30, x: 32, y: 70, color: 'white' },
        /*23*/ { id: 'b11', number: 11, size: 70, x: 50, y: 92, color: '#E74C3C' },
        /*24*/ { id: 'b17', number: 17, size: 45, x: 50, y: 82, color: 'white' },
        /*25*/ { id: 'b6', number: 6, size: 35, x: 50, y: 75, color: '#F39C12' },
        /*26*/ { id: 'b18', number: 18, size: 60, x: 82, y: 82, color: 'white' },
        /*27*/ { id: 'b22', number: 22, size: 40, x: 75, y: 75, color: 'white' },
        /*28*/ { id: 'b4', number: 4, size: 30, x: 68, y: 70, color: 'white' },
        /*29*/ { id: 'b17_2', number: 17, size: 30, x: 63, y: 65, color: 'white' },
        /*30*/ { id: 'b5', number: 5, size: 30, x: 57, y: 65, color: 'white' },
        /*31*/ { id: 'c10_2', number: 10, size: 30, x: 68, y: 58, color: 'white' },
    ];

    const connections = [/* ... same connection data ... */
        [10, 0], [0, 20], [20, 23], [23, 26], [26, 9], [9, 17], [17, 13], [13, 10],
        [11, 15], [15, 18], [18, 27], [27, 25], [25, 21], [21, 12], [12, 4], [4, 11],
        [4, 14], [4, 1], [4, 2], [4, 3], [4, 5], [4, 6], [4, 7], [4, 24], [4, 30], [4, 29],
        [13, 11], [13, 18], [13, 26], [13, 20],
        [23, 10], [23, 17], [23, 8], [23, 0],
        [10, 15], [10, 17], [10, 8], [10, 26], [10, 23],
        [17, 0], [17, 20], [17, 23],
        [0, 8],
        [1, 11], [1, 21],
        [2, 12], [2, 22],
        [3, 16], [3, 25],
        [7, 18], [7, 27],
        [8, 17], [8, 26],
        [11, 20],
        [12, 21],
        [14, 11], [14, 18],
        [16, 12], [16, 19],
        [19, 18], [19, 27], [19, 31],
        [21, 20],
        [22, 21], [22, 25],
        [24, 20], [24, 26],
        [25, 22], [25, 28],
        [27, 26],
        [28, 27], [28, 29],
        [30, 29], [30, 5],
        [31, 6]
    ];

    const outerRingData = [
        { angle: 260, text: '10' }, { angle: 255, text: '8' }, { angle: 250, text: '14' },
        { angle: 245, text: '6' }, { angle: 242, text: '16' }, { angle: 240, text: 'years' }, { angle: 235, text: '10' },
        { angle: 230, text: '14' },
        { angle: 220, text: '12-13' }, { angle: 215, text: '14' },
        { angle: 210, text: '13-14' }, { angle: 205, text: '6' },
        { angle: 200, text: '16-17' }, { angle: 195, text: '17-18' }, { angle: 190, text: '8' },
        { angle: 185, text: '14' }, { angle: 180, text: '10' }, { angle: 175, text: '15' },
        { angle: 165, text: '13' }, { angle: 160, text: '6' },
        { angle: 155, text: '22-23' }, { angle: 150, text: '23-24' }, { angle: 145, text: '25 years' },
        { angle: 140, text: '11' }, { angle: 135, text: '4' }, { angle: 130, text: '20' },
        { angle: 125, text: '26-27' }, { angle: 120, text: '27-28' },
        { angle: 110, text: '11' }, { angle: 100, text: '9' }, { angle: 95, text: '16' },
        { angle: 85, text: '7' }, { angle: 80, text: '32-33' }, { angle: 75, text: '5' },
        { angle: 70, text: '33-34' }, { angle: 65, text: '16' }, { angle: 60, text: '35 years' },
        { angle: 55, text: '21' }, { angle: 50, text: '36-37' }, { angle: 45, text: '5' },
        { angle: 40, text: '12' },
        { angle: 30, text: '21' }, { angle: 25, text: '14' }, { angle: 20, text: '42-43' },
        { angle: 15, text: '43-44' }, { angle: 10, text: '21' }, { angle: 5, text: '45 years' },
        { angle: 0, text: '7' }, { angle: -5, text: '14' }, { angle: -10, text: '46-47' },
        { angle: -15, text: '7' }, { angle: -20, text: '47-48' },
        { angle: -30, text: '11' }, { angle: -40, text: '52-53' },
        { angle: -45, text: '22' }, { angle: -50, text: '53-54' },
        { angle: -60, text: '11' }, { angle: -65, text: '9' }, { angle: -70, text: '56-57' },
        { angle: -75, text: '22' }, { angle: -80, text: '6' }, { angle: -85, text: '57-58' },
        { angle: -90, text: '10' }, { angle: -95, text: '17' }, { angle: -100, text: '62-63' },
        { angle: -105, text: '5' }, { angle: -110, text: '19' }, { angle: -115, text: '63-64' },
        { angle: -120, text: '7' }, { angle: -125, text: '66-67' },
        { angle: -130, text: '5' }, { angle: -135, text: '10' }, { angle: -140, text: '72-73' },
        { angle: -145, text: '7' }, { angle: -150, text: '15' }, { angle: -155, text: '73-74' },
        { angle: -160, text: '5' }, { angle: -165, text: '17' }, { angle: -170, text: '76-77' },
        { angle: -175, text: '19' }, { angle: -180, text: '77-78' },
    ];

    // Create and place nodes
    nodes.forEach(nodeData => {
        const nodeElement = document.createElement('div');
        nodeElement.classList.add('node');
        nodeElement.style.width = `${nodeData.size}px`;
        nodeElement.style.height = `${nodeData.size}px`;
        nodeElement.style.left = `calc(${nodeData.x}% - ${nodeData.size / 2}px)`;
        nodeElement.style.top = `calc(${nodeData.y}% - ${nodeData.size / 2}px)`;
        nodeElement.style.backgroundColor = nodeData.color;
        nodeElement.style.fontSize = `${nodeData.size * 0.4}px`;
        nodeElement.textContent = nodeData.number;
        nodeElement.id = nodeData.id;
        nodesContainer.appendChild(nodeElement);
    });

    // Create and draw lines
    connections.forEach(pair => {
        const node1 = nodes[pair[0]];
        const node2 = nodes[pair[1]];
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', `${node1.x}%`);
        line.setAttribute('y1', `${node1.y}%`);
        line.setAttribute('x2', `${node2.x}%`);
        line.setAttribute('y2', `${node2.y}%`);
        line.setAttribute('stroke', 'black');
        line.setAttribute('stroke-width', '1');
        svg.appendChild(line);
    });

    // Create and place outer ring elements
    const radius = 390; // The radius of the outer circle in pixels
    const centerX = 400;
    const centerY = 400;

    outerRingData.forEach(item => {
        const element = document.createElement('div');
        element.classList.add('outer-ring-element');
        element.textContent = item.text;

        const angleRad = (item.angle - 90) * (Math.PI / 180);
        const x = centerX + radius * Math.cos(angleRad);
        const y = centerY + radius * Math.sin(angleRad);

        element.style.left = `${x}px`;
        element.style.top = `${y}px`;
        element.style.transform = `translate(-50%, -50%) rotate(${item.angle + 90}deg)`;

        outerRingContainer.appendChild(element);
    });
});