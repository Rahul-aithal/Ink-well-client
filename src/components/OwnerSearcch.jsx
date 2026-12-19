import PropTypes from "prop-types";
import { Label } from "./ui/label";
import { Input, LabelInputContainer } from "./ui/input";
import Button from "./ui/button";

const OwnerSearch = ({ searchForOwners, setSearchForOwners, handleSearchForOwners }) => {
  return (
    <LabelInputContainer>
      <Label htmlFor="owner">Invite a co-writer</Label>
      <div className="flex gap-2">
        <Input
          id="owner"
          placeholder="Username"
          value={searchForOwners}
          onChange={(e) => setSearchForOwners(e.target.value)}
          type="text"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSearchForOwners();
            }
          }}
        />
        <Button variant="empty" onClick={handleSearchForOwners} disabled={!searchForOwners.trim()}>
          Find
        </Button>
      </div>
    </LabelInputContainer>
  );
};

OwnerSearch.propTypes = {
  searchForOwners: PropTypes.string.isRequired,
  setSearchForOwners: PropTypes.func.isRequired,
  handleSearchForOwners: PropTypes.func.isRequired,
};

export default OwnerSearch;
