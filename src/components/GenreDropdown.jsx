import PropTypes from "prop-types";
import { Select } from "./ui/select";

const genreOptions = ["All", "Fantasy", "Mystery", "Romance", "Science Fiction", "Adventure"];

const GenreDropdown = ({ selectedGenre, handleGenreSelection }) => (
  <Select
    id="genre-filter"
    label="Genre"
    value={selectedGenre || "All"}
    onChange={handleGenreSelection}
    options={genreOptions}
  />
);

GenreDropdown.propTypes = {
  selectedGenre: PropTypes.string,
  handleGenreSelection: PropTypes.func.isRequired,
};

export default GenreDropdown;
