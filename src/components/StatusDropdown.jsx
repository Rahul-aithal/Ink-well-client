import PropTypes from "prop-types";
import { Select } from "./ui/select";

const statusOptions = ["All", "Draft", "Published", "Editing", "Collaborative"];

const StatusDropdown = ({ selectedStatus, handleStatusSelection }) => (
  <Select
    id="status-filter"
    label="Status"
    value={selectedStatus || "All"}
    onChange={handleStatusSelection}
    options={statusOptions}
  />
);

StatusDropdown.propTypes = {
  selectedStatus: PropTypes.string,
  handleStatusSelection: PropTypes.func.isRequired,
};

export default StatusDropdown;
