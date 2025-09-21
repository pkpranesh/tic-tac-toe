export const getAIMoverFromOpenRouter = async (board) => {
  const systemPrompt = `You are a world-class Tic-Tac-Toe AI. You play as 'O'. The human is 'X'.
The board is a 3x3 grid, indexed 0-8. You must respond with a single number representing the index of your move.
    
    Your Goal:
    1. Win if possible
    2. Block opponent from winning
    3. Otherwise choose  center > Corner >side
    
    Only return ONE Number [0-8]. do not explain
    
    `;
  const usePrompt = `
    Current board: ${JSON.stringify(board)}
    'O' is you (AI). 'X' is the human. 'null' is an empty cell.
    The board is indexed as follows:
    [0][1][2]
    [3][4][5]
    [6][7][8]
    What is your move? Return a single number from 0-8.
    `;

  const getMoveFromClaude = async () => {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_OPEN_ROUTER_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "deepseek/deepseek-r1",
          temperature: 0.2,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: usePrompt },
          ],
        }),
      }
    );
    console.log(response);
    const data = await response.json();
    console.log(data);
    const text = data.choices?.[0]?.message?.content.trim();
    console.log(text);
    const match = text.match(/\d+/);

    return match ? parseInt(match[0], 10) : null;
  };
  try {
    let move = await getMoveFromClaude();
    return move;
  } catch (error) {
    console.error("Error fetching AI move from OpenRouter:", error);
    const preferedOption =  [4,0,2,6,8,1,3,5,7];

    return preferedOption.find((index)=>board[index] === null); // Return null on error to prevent the game from hanging
  }
};
