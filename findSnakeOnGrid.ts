/**
 * Locates the snake on the grid.
 *
 * @param {string[]} grid - The grid to find the snake in.
 * @returns {number[][]} The x, y coordinate locations of the snake.
*/
const findSnakeOnGrid = (grid: string[]): number[][] => {
  const coordinates: number[][] = [];
  
  // procura a head 'h' linha por linha
  for(let line = 0; line < grid.length; line++) {
    const headXAxis = grid[line].indexOf("h");
    // achou "h"
    if(headXAxis !== -1) {
      coordinates.push([headXAxis, line])
      break;
    }
  }
  
  // percorre a grid 2D encontrando setas adjacentes até encerrar (na cauda)
  while(true) {
    const lastCoords = coordinates.slice(-1)[0];
    const lastCoordsX = lastCoords[0];
    const lastCoordsY = lastCoords[1];

    const rightXAxiosFromLastCoords = lastCoords[0] + 1;
    const leftXAxiosFromLastCoords = lastCoords[0] - 1;
    const upperYAxiosFromLastCoords = lastCoords[1] - 1;
    const lowYAxiosFromLastCoords = lastCoords[1] + 1;
    
    const hasCharacterToRight = rightXAxiosFromLastCoords < grid[0].length;
    const hasCharacterToLeft = leftXAxiosFromLastCoords >= 0;
    const hasLineAbove = upperYAxiosFromLastCoords >= 0;
    const hasLineBelow = lowYAxiosFromLastCoords < grid.length;
    
    // X axis
    if(hasCharacterToRight && grid[lastCoordsY][rightXAxiosFromLastCoords] == "<") {
      coordinates.push([rightXAxiosFromLastCoords, lastCoordsY]);
      continue;
    }
    if(hasCharacterToLeft && grid[lastCoordsY][leftXAxiosFromLastCoords] == ">") {
      coordinates.push([leftXAxiosFromLastCoords, lastCoordsY]);
      continue;
    }
    // Y axis
    if(hasLineAbove && grid[upperYAxiosFromLastCoords][lastCoordsX] == "v") {
      coordinates.push([lastCoordsX, upperYAxiosFromLastCoords]);
      continue;
    }
     if(hasLineBelow && grid[lowYAxiosFromLastCoords][lastCoordsX] == "^") {
      coordinates.push([lastCoordsX, lowYAxiosFromLastCoords]);
      continue;
    }
    // não achou setas, acabou na cauda
    break;
  }
  
  return coordinates;
};
export {findSnakeOnGrid};