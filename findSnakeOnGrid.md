Entrada: grade 2D em formato array de strings
Saída: array 2D representando os pares de coords (x,y) da cabeça da cobra até a cauda dela
Restrições: nenhuma

Etapas:
1. itera as linhas buscando o 'h'
2. achou, guarda x e y numa variável 
3. verifica essa variável se a posição [x - 1, y]->, [x + 1, y]<-, [x, y + 1]pra cima, ou [x, y - 1]pra baixo está apontando pra ela
4. se sim, repete 2.: achou, guarda essa nova posição x e y numa variável
5. repete 3.: verifica se a posição está apontando pra ela.
6. se não, finaliza o loop
Resumo: depois de achar a cabeça 'h', procurar em cima, baixo, esquerda e direita por setas que apontam para ela. e assim em diante até a causa.

Porquê fiz `while(true)`:
Depois de algum tempo pensando, eu entendi que a implementação da busca pelo corpo da cobra até a cauda precisava acontecer num número quase ilimitado de vezes, para abarcar qualquer grid 2D com tamanhos variados de cobras.
Li [essa](https://www.reddit.com/r/learnprogramming/comments/nbd45m/is_using_a_whiletrue_loop_bad_coding_practice/?tl=pt-br) discussão no Reddit e acredito fortemente que essa não é uma má prática, em si, desde que usada de acordo e que faça sentido ao contexto da aplicação.
O algoritmo tem um bom tempo de execução (em torno de 3000ms aqui na plataforma).