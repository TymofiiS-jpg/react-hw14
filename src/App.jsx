import { Container, Typography } from "@mui/material";
import "./App.css";
import User from "./Components/User";
import UserForm from "./Components/UserForm";

function App() {
  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Redux User App
      </Typography>

      <User />
      <UserForm />
    </Container>
  );
}

export default App;
