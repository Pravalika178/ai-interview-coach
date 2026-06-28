import express from "express";
import cors from "cors";
import { addMemory, getMemories } from "./memory.js";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", (req, res) => {
  const { message } = req.body;

  const lower = message.toLowerCase();

  // Store memories
  if (lower.includes("trees")) {
    addMemory("Trees");
  }

  if (
    lower.includes("dynamic programming") ||
    lower.includes("dp")
  ) {
    addMemory("DP");
  }

  if (lower.includes("java")) {
    addMemory("Java");
  }

  let answer = "Memory saved successfully.";

  const memories = getMemories();

  if (
    lower.includes("practice") ||
    lower.includes("study")
  ) {
    if (memories.includes("Trees")) {
      answer = `
You previously struggled with Trees.

Today's Practice:
1. Tree Traversal
2. Diameter of Tree
3. Lowest Common Ancestor
`;
    } else if (memories.includes("DP")) {
      answer = `
You previously struggled with Dynamic Programming.

Today's Practice:
1. Fibonacci
2. House Robber
3. Knapsack
`;
    } else if (memories.includes("Java")) {
      answer = `
You previously wanted Java Interview Preparation.

Today's Practice:
1. OOP
2. Collections
3. Exception Handling
`;
    } else {
      answer = `
No weaknesses found.

Practice:
1. Arrays
2. Strings
3. HashMap
`;
    }
  }

  let model = "";
  let reason = "";

  if (message.length < 50) {
    model = "Llama-3-8B";
    reason = "Simple Question";
  } else {
    model = "GPT-4";
    reason = "Complex Question";
  }

  res.json({
    answer,
    memories,
    model,
    reason
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});