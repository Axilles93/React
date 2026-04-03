import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

export default function BasicPaginationMy({ onChange, page, count }) {
  return (
    <Stack spacing={2}>
      <Pagination
        count={count}
        page={page}
        onChange={onChange}
        color="primary"
      />
    </Stack>
  );
}
