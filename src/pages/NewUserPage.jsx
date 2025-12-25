import PageContainer from "../component/PageContainer";
import PageBox from "../component/PageBox";
import {
  Checkbox,
  CircularProgress,
  FormControlLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  TextField,
} from "@mui/material";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const NewUsersPage = () => {
  const user = useSelector((state) => state.user);
  const locationData = useLocation().state;
  console.log("DAT", locationData);
  const [firstName, setFirstName] = useState(locationData?.firstName || "");
  const [lastName, setLastName] = useState(locationData?.lastName || "");
  const [location, setLocation] = useState(locationData?.location || "");
  const [username, setUsername] = useState(locationData?.username || "");
  const [password, setPassword] = useState(locationData?.password || "");
  const [userType, setUserType] = useState(
    user.admin.userType == "admin" ? "Distributor" : "Prime User"
  );
  const [errors, setErrors] = useState({});
  const [isUserActive, setIsUserActive] = useState(
    locationData?.isUserActive || true
  );
  const [allowSelectWinner, setAllowSelectWinner] = useState(
    locationData?.allowSelectWinner || true
  );
  const [loading, setLoading] = useState(false);
  const [locations, setLocations] = useState([]);
  const [mobileNo, setMobileNo] = useState(locationData?.mobileNo || "");

  const navigate = useNavigate();

  const validateFields = () => {
    let errors = {};
    if (firstName.trim() === "") {
      errors.firstName = "First name is required";
    }
    if (lastName.trim() === "") {
      errors.lastName = "Last name is required";
    }
    if (username.trim() === "") {
      errors.username = "Username is required";
    }
    if (password.trim() === "" && locationData == null) {
      errors.password = "Password is required";
    }

    if (mobileNo.length != 10) {
      errors.mobileNo = "Enter Valid Mobile Number";
    }
    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const getAllLocations = async () => {
    try {
      let response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/location/getAllLocations`
      );
      setLocations(response.data.data);
    } catch (error) {
      console.log(error.data);
    }
  };

  const handleCreateUser = async () => {
    setLoading(true);
    try {
      let userData = {
        firstName,
        lastName,
        location,
        username,
        password,
        userType,
        isUserActive,
        mobileNo,
        creatorId: user.admin._id,
        allowSelectWinner,
      };

      const isValid = validateFields();
      if (isValid) {
        await axios({
          method: "post",
          url: `${import.meta.env.VITE_API_BASE_URL}/users/register`,
          data: userData,
        });
        setLoading(false);
        navigate("/users");
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
    setLoading(false);
  };
  const handleUpdate = async () => {
    setLoading(true);
    try {
      let userData = {
        firstName,
        lastName,
        location,
        username,
        password,
        userType,
        isUserActive,
        mobileNo,
        creatorId: user.admin._id,
        allowSelectWinner,
      };

      const isValid = validateFields();
      if (isValid) {
        let data = {
          userId:locationData._id,
          data:userData
        }
        await axios({
          method: "post",
          url: `${import.meta.env.VITE_API_BASE_URL}/admin/updateUser`,
          data
        });
        setLoading(false);
        navigate("/users");
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getAllLocations();
  }, []);

  return (
    <PageContainer>
      <div className="flex flex-row justify-between gap-3">
        <div className="flex flex-row gap-3">
          <p>Home</p>
          <p>/</p>
          <p className="">Users</p>
          <p>/</p>
          <p className="text-violet-500">Add New User</p>
        </div>
      </div>
      <PageBox>
        <div className="flex flex-row justify-start gap-16  flex-wrap sm:gap-4 sm:grid sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label className="font-bold">First Name</label>
            <TextField
              id="outlined-basic"
              label="First Name"
              variant="outlined"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
              }}
            />
            {errors.firstName && <div>{errors.firstName}</div>}
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-bold">Last Name</label>
            <TextField
              id="outlined-basic"
              label="Last Name"
              variant="outlined"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
              }}
            />
            {errors.lastName && <div>{errors.lastName}</div>}
          </div>
          <div className="w-48">
            <label id="demo-simple-select-label" className="font-bold">
              Location
            </label>
            <Select
              className="w-48"
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              label="Location"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
              }}
            >
              {locations?.map((loc) => {
                if (loc.active) {
                  return (
                    <MenuItem value={loc.name} key={loc.name}>
                      {loc.name.toUpperCase()}
                    </MenuItem>
                  );
                }
              })}
            </Select>
            {errors.location && <div>{errors.location}</div>}
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-bold">Mobile Number</label>
            <TextField
              type="number"
              id="outlined-basic"
              label="Mobile Number"
              variant="outlined"
              value={mobileNo}
              onChange={(e) => {
                setMobileNo(e.target.value);
              }}
            />
            {errors.mobileNo && <div>{errors.mobileNo}</div>}
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-bold">Username</label>
            <TextField
              id="outlined-basic"
              label="Username"
              variant="outlined"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
              }}
            />
            {errors.username && <div>{errors.username}</div>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold">Password</label>
            <TextField
              id="outlined-basic"
              label="Password"
              variant="outlined"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
            {errors.password && <div>{errors.password}</div>}
          </div>
          {/* <div className="flex flex-col gap-2">
            <label id="demo-radio-buttons-group-label" className="font-bold">
              User Type
            </label>
            <RadioGroup
              row
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="Prime User"
              name="radio-buttons-group"
              value={userType}
              onChange={(e) => {
                setUserType(e.target.value);
              }}
            >
              {user.admin.userType != "admin" && (
                <FormControlLabel
                  value="Prime User"
                  control={<Radio />}
                  label="Prime User"
                />
              )}
              {user.admin.userType != "Distributor" && (
                <FormControlLabel
                  value="Distributor"
                  control={<Radio />}
                  label="Distributor"
                />
              )}
            </RadioGroup>
          </div> */}
          {user.admin.userType != "admin" && (
            <div className="flex flex-col gap-2">
              <label className="font-bold">Active</label>
              <FormControlLabel
                value={isUserActive}
                onChange={(e) => {
                  setIsUserActive(e.target.value);
                }}
                control={
                  <Checkbox
                    defaultChecked={isUserActive}
                    onChange={(e) => {
                      setIsUserActive(e.target.value);
                    }}
                  />
                }
              />
            </div>
          )}
          {user.admin.userType == "admin" && (
            <div className="flex flex-row justify-center items-center gap-2">
              <label className="font-bold">Allow Draw Winner</label>
              <FormControlLabel
                value={allowSelectWinner}
                onChange={(e) => {
                  setAllowSelectWinner(e.target.value);
                }}
                control={
                  <Checkbox
                    defaultChecked={allowSelectWinner}
                    onChange={(e) => {
                      setAllowSelectWinner(e.target.value);
                    }}
                  />
                }
              />
              <label className="font-bold">Active</label>
              <FormControlLabel
                value={isUserActive}
                onChange={(e) => {
                  setIsUserActive(e.target.value);
                }}
                control={
                  <Checkbox
                    defaultChecked={isUserActive}
                    onChange={(e) => {
                      setIsUserActive(e.target.value);
                    }}
                  />
                }
              />
            </div>
          )}
          <div className="flex flex-row w-full justify-end sm:justify-start gap-4 sm:gap-2">
            {locationData == null ? (
              <button
                onClick={handleCreateUser}
                className="flex-row 
              p-3 font-semibold  bg-purple-500 h-fit flex items-center gap-2 text-white px-8 rounded-3xl "
              >
                {loading ? <CircularProgress /> : <p>SAVE</p>}
              </button>
            ) : (
              <button
                onClick={handleUpdate}
                className="flex-row 
              p-3 font-semibold  bg-purple-500 h-fit flex items-center gap-2 text-white px-8 rounded-3xl "
              >
                {loading ? <CircularProgress /> : <p>UPDATE</p>}
              </button>
            )}

            <NavLink
              to={"/users"}
              className="flex flex-row 
              p-3 font-semibold  bg-red-500 h-fit  items-center gap-2 text-white px-8 rounded-3xl  "
            >
              <p>CANCLE</p>
            </NavLink>
          </div>
        </div>
      </PageBox>
    </PageContainer>
  );
};

export default NewUsersPage;
