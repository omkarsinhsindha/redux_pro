import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchQuiz = createAsyncThunk("quiz/fetchQuiz", async () => {
  const res = await axios.get(
    "https://dbioz2ek0e.execute-api.ap-south-1.amazonaws.com/mockapi/get-quiz"
  );
  return res.data.data;
});

const quizSlice = createSlice({
  name: "quiz",
  initialState: {
    questions: [],
    current: 0,
    score: 0
  },
  reducers: {
    nextQuestion: (state) => {
      state.current += 1;
    },
    addScore: (state) => {
      state.score += 1;
    },
    resetQuiz: (state) => {
      state.current = 0;
      state.score = 0;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchQuiz.fulfilled, (state, action) => {
      state.questions = action.payload;
    });
  }
});

export const { nextQuestion, addScore, resetQuiz } = quizSlice.actions;
export default quizSlice.reducer;