import { Card, CardContent, Typography } from "@mui/material";
import { connect } from "react-redux";

function User({ name, status }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          User
        </Typography>

        <Typography>
          <b>Name:</b> {name}
        </Typography>

        <Typography>
          <b>Status:</b> {status}
        </Typography>
      </CardContent>
    </Card>
  );
}

const mapStateToProps = (state) => ({
  name: state.name,
  status: state.status,
});
export default connect(mapStateToProps)(User);
