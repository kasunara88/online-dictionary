import React, { useState } from "react";
import { Box } from "@mui/material";

function SearchBar({ onSearch }) {
  const [word, setWord] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(word);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ mt: 2, display: "flex", justifyContent: "center" }}
    >
      <h1>Free Dictionary</h1>
      <TextField
        fullWidth
        label="Search..."
        variant="outlined"
        value={word}
        onChange={(e) => setWord(e.target.value)}
      />
    </Box>
  );
}

export default SearchBar;
