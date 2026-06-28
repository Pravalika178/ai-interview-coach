let memories = [];

export const addMemory = (text) => {
  memories.push(text);
};

export const getMemories = () => {
  return memories;
};