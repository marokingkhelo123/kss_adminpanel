import axios from "axios";
import ProfitPointsComponent from "../component/Dashboard/ProfitPointsComponent";
import TotalOrderPointsComponent from "../component/Dashboard/TotalOrderPointsComponent";
import WinningPointsComponent from "../component/Dashboard/WinningPointsComponent";
import { useEffect, useState } from "react";
import { CircularProgress } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateUser } from "../store/Slices/userSlice";

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const user = useSelector((state) => state.user);

  const dispatch = useDispatch();

  useEffect(() => {
    let countdownInterval = setInterval(getDashboardDetails, 60000);
    getDashboardDetails();
    return () => clearInterval(countdownInterval);
  }, []);

  const getDashboardDetails = async () => {
    try {
      const response = await axios({
        method: "post",
        data: { userId: user.admin._id, userType: user.admin.userType },
        url: `${import.meta.env.VITE_API_BASE_URL}/admin/dashboard-details`,
      });
      setData(response.data.data);
    } catch (error) {
      dispatch(
        updateUser({
          admin: {},
          refreshToken: "",
          accessToken: "",
          isLoggedIn: false,
        })
      );
    }
  };

  useEffect(() => {
    getDashboardDetails();
  }, [user]);

  return (
    <div className="w-3/4 flex flex-col justify-center  mx-auto sm:w-screen sm:mt-12">
      {data == null ? (
        <div className="flex items-center justify-center flex-row h-96 ">
          <CircularProgress />
        </div>
      ) : (
        <div className="sm:mx-2">
          <TotalOrderPointsComponent orderPoints={data.orderPoints} />
          <div className="flex flex-row  sm:flex-col">
            <WinningPointsComponent winningPoints={data.winning_points} />
            <ProfitPointsComponent profitPoints={data.profit_points} />
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
