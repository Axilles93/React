import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

export default function TableMui({
  columns,
  rows = [], //eger null ve undefined olsa proqram partlayir ,bu sebebden bos qoyuram
  handleDelete,
  handleEdit,
}) {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            {columns?.map((item, index) => {
              return <TableCell key={index}>{item}</TableCell>;
            })}
          </TableRow>
        </TableHead>
        <TableBody>
          {Array.isArray(rows) && rows.length > 0 ? (
            rows?.map((rov) => (
              <TableRow
                key={rov?.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {rov?.id}
                </TableCell>
                <TableCell align="right">{rov.name}</TableCell>
                <TableCell align="right">
                  {<img src={rov?.image} alt="" width="50" />}
                </TableCell>
                <TableCell align="right">{rov?.description}</TableCell>
                <TableCell align="right">
                  <button
                    onClick={() => {
                      handleEdit(rov?.id);
                    }}
                  >
                    edit
                  </button>
                </TableCell>
                <TableCell align="right">
                  <button
                    onClick={() => {
                      handleDelete(rov?.id);
                    }}
                  >
                    sil
                  </button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <p>Göstəriləcək məlumat yoxdur.</p>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
