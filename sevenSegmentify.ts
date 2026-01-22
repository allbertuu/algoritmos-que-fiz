const sevenSegmentify = (time: string): string => {
  const digits: { [index: string]: string[] } = {
    "0": [" _ ", "| |", "|_|"],
    "1": ["   ", "  |", "  |"],
    "2": [" _ ", " _|", "|_ "],
    "3": [" _ ", " _|", " _|"],
    "4": ["   ", "|_|", "  |"],
    "5": [" _ ", "|_ ", " _|"],
    "6": [" _ ", "|_ ", "|_|"],
    "7": [" _ ", "  |", "  |"],
    "8": [" _ ", "|_|", "|_|"],
    "9": [" _ ", "|_|", " _|"],
  };

  const hour1 = time[0];
  const hour2 = time[1];
  const minutes1 = time[3];
  const minutes2 = time[4];

  // Adds an "empty" space if there's a 0 on left on the first half "Hour"
  // otherwise, returns the digit
  const grid1 = hour1 === "0" ? ["   ", "   ", "   "] : digits[hour1];
  const grid2 = digits[hour2];
  const separator = ["   ", " . ", " . "];
  const grid3 = digits[minutes1];
  const grid4 = digits[minutes2];

  let finalGrid = "";
  const totalLines = 3;

  for (let i = 0; i < totalLines; i++) {
    const lineBreakExceptLastLine = i == 2 ? "" : "\n";
    finalGrid +=
      grid1[i] +
      grid2[i] +
      separator[i] +
      grid3[i] +
      grid4[i] +
      lineBreakExceptLastLine;
  }

  return finalGrid;
};

export default sevenSegmentify;
