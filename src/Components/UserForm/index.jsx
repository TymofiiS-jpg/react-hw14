import { useState } from "react";
import { setUserInfo } from "../../redux/actions";
import {
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { connect } from "react-redux";

function UserForm({ setUserInfo }) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || !status.trim()) {
      alert("Заполните все поля");
      return;
    }
    setUserInfo(name, status);

    setName("");
    setStatus("");
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Refresh user
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Name"
              variant="outlined"
              value={name}
              onChange={(event) => setName(event.target.value)}
              fullWidth
            />
            <TextField
              label="Status"
              variant="outlined"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              fullWidth
            />
            <Button variant="contained" type="submit">
              Refresh
            </Button>
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
}
const mapDispatchToProps = {
  setUserInfo,
};
export default connect(null, mapDispatchToProps)(UserForm);
