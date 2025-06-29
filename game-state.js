// Game state management module
export class GameState {
    constructor() {
        this.GAME_CONFIG = {
            easy: { gridSize: 4, initialBlocks: 2, sandGrains: 15 },
            medium: { gridSize: 5, initialBlocks: 5, sandGrains: 20 },
            hard: { gridSize: 6, initialBlocks: 6, sandGrains: 25 },
            zen: { gridSize: 4, initialBlocks: 2, sandGrains: 15 }
        };
        
        this.reset();
    }
    
    reset() {
        this.gridSize = 0;
        this.boardState = [];
        this.score = 0;
        this.selectedBlockIndex = -1;
        this.currentDifficulty = 'easy';
        this.blockData = new Map();
        this.nextSpawnIndices = [];
    }
    
    initializeGame(difficulty) {
        this.currentDifficulty = difficulty;
        this.blockData.clear();
        this.initializeBlockData();
        const config = this.GAME_CONFIG[difficulty];
        this.gridSize = config.gridSize;
        this.score = 0;
        this.selectedBlockIndex = -1;
        this.boardState = new Array(this.gridSize * this.gridSize).fill(0);
        this.nextSpawnIndices = [];
        return config;
    }

    initializeBlockData() {
        const data = [
            { value: 1, title: 'Prompt', bgColor: '#eee4da', color: '#776e65' },
            { value: 2, title: 'Snippet', bgColor: '#ede0c8', color: '#776e65' },
            { value: 3, title: 'Component', bgColor: '#f2b179', color: '#f9f6f2' },
            { value: 4, title: 'API Call', bgColor: '#f59563', color: '#f9f6f2' },
            { value: 5, title: 'Function', bgColor: '#f67c5f', color: '#f9f6f2' },
            { value: 6, title: 'Module', bgColor: '#f65e3b', color: '#f9f6f2' },
            { value: 7, title: 'Service', bgColor: '#edcf72', color: '#f9f6f2' },
            { value: 8, title: 'Database', bgColor: '#edcc61', color: '#f9f6f2' },
            { value: 9, title: 'Schema', bgColor: '#3c3a32', color: '#f9f6f2' },
            { value: 10, title: 'Deployment', bgColor: '#6a1b9a', color: '#f9f6f2' },
            { value: 11, title: 'Microservice', bgColor: '#4a148c', color: '#f9f6f2' },
            { value: 12, title: 'AI Model', bgColor: '#311b92', color: '#f9f6f2' },
        ];
        data.forEach(d => this.blockData.set(d.value, d));
    }
    
    getNewBlockValue() {
        const rand = Math.random();

        if (this.score < 100) {
            return 1;
        } else if (this.score < 500) {
            return rand < 0.8 ? 1 : 2;
        } else if (this.score < 1500) {
            if (rand < 0.6) return 1;
            if (rand < 0.9) return 2;
            return 3;
        } else if (this.score < 3000) {
            if (rand < 0.40) return 1;
            if (rand < 0.75) return 2;
            if (rand < 0.95) return 3;
            return 4;
        } else {
            if (rand < 0.20) return 1;
            if (rand < 0.50) return 2;
            if (rand < 0.80) return 3;
            if (rand < 0.95) return 4;
            return 5;
        }
    }
    
    areNeighbors(index1, index2) {
        const row1 = Math.floor(index1 / this.gridSize);
        const col1 = index1 % this.gridSize;
        const row2 = Math.floor(index2 / this.gridSize);
        const col2 = index2 % this.gridSize;

        const rowDiff = Math.abs(row1 - row2);
        const colDiff = Math.abs(col1 - col2);

        return rowDiff <= 1 && colDiff <= 1 && (rowDiff + colDiff > 0);
    }
    
    getEmptyCells() {
        const emptyCells = [];
        for (let i = 0; i < this.boardState.length; i++) {
            if (this.boardState[i] === 0) {
                emptyCells.push(i);
            }
        }
        return emptyCells;
    }
    
    updateScore(points) {
        this.score += points;
        document.getElementById('score').textContent = this.score;
    }
    
    selectBlock(index) {
        this.selectedBlockIndex = index;
    }
    
    deselectBlock() {
        this.selectedBlockIndex = -1;
    }
    
    placeBlock(index, value) {
        this.boardState[index] = value;
    }
    
    removeBlock(index) {
        this.boardState[index] = 0;
    }
    
    getBlockValue(index) {
        return this.boardState[index];
    }
    
    isBlockSelected(index) {
        return this.selectedBlockIndex === index;
    }
    
    hasSelectedBlock() {
        return this.selectedBlockIndex !== -1;
    }
    
    getSelectedBlockIndex() {
        return this.selectedBlockIndex;
    }

    getBlockDataForValue(value) {
        return this.blockData.get(value);
    }
}